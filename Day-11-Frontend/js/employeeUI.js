const departments = [
  "Design",
  "Engineering",
  "Finance",
  "Marketing",
  "People & Culture",
  "Product",
  "Sales"
];

const avatarColors = [
  ["#eee8ff", "#6553a2"],
  ["#fde9df", "#9d624c"],
  ["#e0f2e8", "#4b775d"],
  ["#e2eefb", "#4f6e96"],
  ["#ffefcc", "#8b7042"],
  ["#f8e4ec", "#925974"]
];

const addFields = {
  name: document.querySelector("#employee-name"),
  email: document.querySelector("#employee-email"),
  role: document.querySelector("#employee-role"),
  department: document.querySelector("#employee-department"),
  salary: document.querySelector("#employee-salary")
};

const editFields = {
  name: document.querySelector("#edit-name"),
  email: document.querySelector("#edit-email"),
  role: document.querySelector("#edit-role"),
  department: document.querySelector("#edit-department"),
  salary: document.querySelector("#edit-salary")
};

function createFieldErrors(prefix = "") {
  return Object.fromEntries(Object.keys(addFields).map((key) => [
    key,
    document.querySelector(`#${prefix}${key}-error`)
  ]));
}

const addErrors = createFieldErrors();
const editErrors = createFieldErrors("edit-");

export const employeeList = document.querySelector("#employee-list");
export const employeeForm = document.querySelector("#employee-form");
export const editForm = document.querySelector("#edit-form");
export const editDialog = document.querySelector("#edit-dialog");
export const searchInput = document.querySelector("#search-input");
export const departmentFilter = document.querySelector("#department-filter");

const employeeCount = document.querySelector("#employee-count");
const salaryTotal = document.querySelector("#salary-total");
const sidebarCount = document.querySelector("#sidebar-count");
const resultsLabel = document.querySelector("#results-label");
const emptyState = document.querySelector("#empty-state");
const formStatus = document.querySelector("#form-status");

function populateDepartmentOptions() {
  departments.forEach((department) => {
    const filterOption = document.createElement("option");
    filterOption.value = department;
    filterOption.textContent = department;
    departmentFilter.append(filterOption);

    [addFields.department, editFields.department].forEach((select) => {
      const option = document.createElement("option");
      option.value = department;
      option.textContent = department;
      select.append(option);
    });
  });
}

function formatCurrency(value) {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(value);
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join("");
}

function createCell() {
  return document.createElement("td");
}

function createEmployeeRow(employee, index) {
  const row = document.createElement("tr");
  const [background, foreground] = avatarColors[index % avatarColors.length];

  const nameCell = createCell();
  const employeeCell = document.createElement("div");
  employeeCell.className = "employee-cell";
  const avatar = document.createElement("span");
  avatar.className = "employee-avatar";
  avatar.style.backgroundColor = background;
  avatar.style.color = foreground;
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = getInitials(employee.name);

  const nameCopy = document.createElement("span");
  const name = document.createElement("span");
  name.className = "employee-name";
  name.textContent = employee.name;
  const subtitle = document.createElement("span");
  subtitle.className = "employee-subtitle";
  subtitle.textContent = `Employee #${employee.id}`;
  nameCopy.append(name, subtitle);
  employeeCell.append(avatar, nameCopy);
  nameCell.append(employeeCell);

  const roleCell = createCell();
  const role = document.createElement("span");
  role.className = "role-text";
  role.textContent = employee.role;
  roleCell.append(role);

  const departmentCell = createCell();
  const department = document.createElement("span");
  department.className = "department-tag";
  department.textContent = employee.department;
  departmentCell.append(department);

  const emailCell = createCell();
  const email = document.createElement("a");
  email.className = "email-link";
  email.href = `mailto:${employee.email}`;
  email.textContent = employee.email;
  emailCell.append(email);

  const salaryCell = createCell();
  salaryCell.className = "salary-cell";
  salaryCell.textContent = formatCurrency(employee.salary);

  const actionCell = createCell();
  actionCell.className = "row-actions";
  const editButton = document.createElement("button");
  editButton.className = "edit-button";
  editButton.type = "button";
  editButton.dataset.employeeId = String(employee.id);
  editButton.setAttribute("aria-label", `Edit ${employee.name}`);
  editButton.textContent = "Edit";
  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.dataset.employeeId = String(employee.id);
  deleteButton.setAttribute("aria-label", `Delete ${employee.name}`);
  deleteButton.title = `Delete ${employee.name}`;
  deleteButton.textContent = "×";
  actionCell.append(editButton, deleteButton);

  row.append(nameCell, roleCell, departmentCell, emailCell, salaryCell, actionCell);
  return row;
}

export function renderEmployees(employees) {
  const searchTerm = searchInput.value.trim().toLocaleLowerCase();
  const selectedDepartment = departmentFilter.value;
  const visibleEmployees = employees.filter((employee) => {
    const matchesName = employee.name.toLocaleLowerCase().includes(searchTerm);
    const matchesDepartment = !selectedDepartment || employee.department === selectedDepartment;
    return matchesName && matchesDepartment;
  });

  employeeList.replaceChildren(...visibleEmployees.map(createEmployeeRow));
  employeeCount.textContent = String(employees.length);
  sidebarCount.textContent = String(employees.length).padStart(2, "0");
  salaryTotal.textContent = formatCurrency(employees.reduce((total, employee) => total + employee.salary, 0));
  resultsLabel.textContent = `Showing ${visibleEmployees.length} of ${employees.length} ${employees.length === 1 ? "teammate" : "teammates"}`;
  emptyState.hidden = visibleEmployees.length !== 0;
}

export function showMessage(message, type = "error") {
  formStatus.textContent = message;
  formStatus.classList.toggle("success", type === "success");
  formStatus.classList.toggle("error", type === "error");
}

export function collectFormData(fields) {
  return {
    name: fields.name.value.trim().replace(/\s+/g, " "),
    email: fields.email.value.trim(),
    role: fields.role.value.trim(),
    department: fields.department.value,
    salary: fields.salary.value.trim() === "" ? Number.NaN : Number(fields.salary.value)
  };
}

export function validateForm(fields, errorElements, data, employees, excludedId = null) {
  const messages = {};

  if (data.name.length < 2) {
    messages.name = "Please enter a name with at least 2 characters.";
  } else if (!/^[\p{L}][\p{L}\p{M}' -]*$/u.test(data.name)) {
    messages.name = "Use letters, spaces, apostrophes, or hyphens only.";
  }

  if (!fields.email.validity.valid) {
    messages.email = "Enter a valid email address.";
  } else if (employees.some((employee) => employee.id !== excludedId
    && employee.email.toLocaleLowerCase() === data.email.toLocaleLowerCase())) {
    messages.email = "That email is already in the directory.";
  }

  if (!data.role) {
    messages.role = "Please enter a job title.";
  }

  if (!data.department) {
    messages.department = "Please choose a department.";
  }

  if (!fields.salary.validity.valid || !Number.isFinite(data.salary) || data.salary < 0) {
    messages.salary = "Enter a valid salary of zero or more.";
  }

  Object.keys(errorElements).forEach((key) => {
    const message = messages[key] || "";
    errorElements[key].textContent = message;
    fields[key].setAttribute("aria-invalid", message ? "true" : "false");
    fields[key].setAttribute("aria-describedby", errorElements[key].id);
  });

  const firstInvalidField = Object.keys(errorElements).find((key) => messages[key]);
  if (firstInvalidField) {
    fields[firstInvalidField].focus();
    return false;
  }
  return true;
}

function resetForm(form, fields, errors) {
  form.reset();
  Object.keys(errors).forEach((key) => {
    errors[key].textContent = "";
    fields[key].setAttribute("aria-invalid", "false");
  });
}

export function setupEmployeeUI() {
  populateDepartmentOptions();
  document.querySelector("#today-label").textContent = new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(new Date());
}

export const addFormFields = addFields;
export const addFormErrors = addErrors;
export const editFormFields = editFields;
export const editFormErrors = editErrors;
export { resetForm };
