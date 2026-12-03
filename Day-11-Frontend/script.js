"use strict";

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

let employees = [
  { id: 1001, name: "Amelia Morgan", email: "amelia.morgan@acme.co", role: "Product Designer", department: "Design" },
  { id: 1002, name: "Noah Williams", email: "noah.williams@acme.co", role: "Frontend Engineer", department: "Engineering" },
  { id: 1003, name: "Sofia Chen", email: "sofia.chen@acme.co", role: "People Partner", department: "People & Culture" },
  { id: 1004, name: "Leo Thompson", email: "leo.thompson@acme.co", role: "Product Manager", department: "Product" },
  { id: 1005, name: "Priya Patel", email: "priya.patel@acme.co", role: "Brand Strategist", department: "Marketing" }
];

const employeeList = document.querySelector("#employee-list");
const employeeCount = document.querySelector("#employee-count");
const sidebarCount = document.querySelector("#sidebar-count");
const resultsLabel = document.querySelector("#results-label");
const searchInput = document.querySelector("#search-input");
const departmentFilter = document.querySelector("#department-filter");
const employeeForm = document.querySelector("#employee-form");
const formStatus = document.querySelector("#form-status");
const emptyState = document.querySelector("#empty-state");

const fields = {
  name: document.querySelector("#employee-name"),
  email: document.querySelector("#employee-email"),
  role: document.querySelector("#employee-role"),
  department: document.querySelector("#employee-department")
};

const errors = {
  name: document.querySelector("#name-error"),
  email: document.querySelector("#email-error"),
  role: document.querySelector("#role-error"),
  department: document.querySelector("#department-error")
};

function populateDepartmentOptions() {
  departments.forEach((department) => {
    const filterOption = document.createElement("option");
    filterOption.value = department;
    filterOption.textContent = department;
    departmentFilter.append(filterOption);

    const formOption = document.createElement("option");
    formOption.value = department;
    formOption.textContent = department;
    fields.department.append(formOption);
  });
}

function getInitials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function createCell(className) {
  const cell = document.createElement("td");
  if (className) {
    cell.className = className;
  }
  return cell;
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

  const actionCell = createCell();
  const deleteButton = document.createElement("button");
  deleteButton.className = "delete-button";
  deleteButton.type = "button";
  deleteButton.dataset.employeeId = String(employee.id);
  deleteButton.setAttribute("aria-label", `Delete ${employee.name}`);
  deleteButton.title = `Delete ${employee.name}`;
  deleteButton.textContent = "×";
  actionCell.append(deleteButton);

  row.append(nameCell, roleCell, departmentCell, emailCell, actionCell);
  return row;
}

function renderEmployees() {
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
  resultsLabel.textContent = `Showing ${visibleEmployees.length} of ${employees.length} ${employees.length === 1 ? "teammate" : "teammates"}`;
  emptyState.hidden = visibleEmployees.length !== 0;
}

function validateForm(data) {
  const messages = {};

  if (data.name.length < 2) {
    messages.name = "Please enter a name with at least 2 characters.";
  } else if (!/^[\p{L}][\p{L}\p{M}' -]*$/u.test(data.name)) {
    messages.name = "Use letters, spaces, apostrophes, or hyphens only.";
  }

  if (!fields.email.validity.valid) {
    messages.email = "Enter a valid email address.";
  } else if (employees.some((employee) => employee.email.toLocaleLowerCase() === data.email.toLocaleLowerCase())) {
    messages.email = "That email is already in the directory.";
  }

  if (!data.role) {
    messages.role = "Please enter a job title.";
  }

  if (!data.department) {
    messages.department = "Please choose a department.";
  }

  Object.keys(errors).forEach((key) => {
    const message = messages[key] || "";
    errors[key].textContent = message;
    fields[key].setAttribute("aria-invalid", message ? "true" : "false");
    fields[key].setAttribute("aria-describedby", errors[key].id);
  });

  return Object.keys(messages).length === 0;
}

function clearFieldError(event) {
  const field = event.currentTarget;
  const error = errors[field.name];
  if (error) {
    error.textContent = "";
    field.setAttribute("aria-invalid", "false");
  }
  formStatus.textContent = "";
  formStatus.classList.remove("success");
}

employeeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  formStatus.classList.remove("success");

  const data = {
    name: fields.name.value.trim().replace(/\s+/g, " "),
    email: fields.email.value.trim(),
    role: fields.role.value.trim(),
    department: fields.department.value
  };

  if (!validateForm(data)) {
    const firstInvalidField = Object.keys(errors).find((key) => errors[key].textContent);
    if (firstInvalidField) {
      fields[firstInvalidField].focus();
    }
    return;
  }

  const nextId = employees.reduce((highestId, employee) => Math.max(highestId, employee.id), 1000) + 1;
  employees = [...employees, { id: nextId, ...data }];
  employeeForm.reset();
  Object.keys(errors).forEach((key) => {
    errors[key].textContent = "";
    fields[key].setAttribute("aria-invalid", "false");
  });
  searchInput.value = "";
  departmentFilter.value = "";
  formStatus.textContent = `${data.name} has been added to the team.`;
  formStatus.classList.add("success");
  renderEmployees();
  fields.name.focus();
});

Object.values(fields).forEach((field) => {
  field.addEventListener("input", clearFieldError);
  field.addEventListener("change", clearFieldError);
});

searchInput.addEventListener("input", renderEmployees);
departmentFilter.addEventListener("change", renderEmployees);

document.querySelector("#clear-filters").addEventListener("click", () => {
  searchInput.value = "";
  departmentFilter.value = "";
  renderEmployees();
  searchInput.focus();
});

employeeList.addEventListener("click", (event) => {
  const deleteButton = event.target.closest("button[data-employee-id]");
  if (!deleteButton) {
    return;
  }

  const employeeId = Number(deleteButton.dataset.employeeId);
  employees = employees.filter((employee) => employee.id !== employeeId);
  renderEmployees();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat(undefined, {
  weekday: "short",
  month: "short",
  day: "numeric"
}).format(new Date());

populateDepartmentOptions();
renderEmployees();
