import {
  addEmployee,
  deleteEmployee,
  EmployeeServiceError,
  getEmployees,
  updateEmployee
} from "./employeeService.js";
import {
  addFormErrors,
  addFormFields,
  collectFormData,
  departmentFilter,
  editDialog,
  editForm,
  editFormErrors,
  editFormFields,
  employeeForm,
  employeeList,
  renderEmployees,
  resetForm,
  searchInput,
  setupEmployeeUI,
  showMessage,
  validateForm
} from "./employeeUI.js";

let employees = [];

setupEmployeeUI();

try {
  const result = getEmployees();
  employees = result.employees;
  renderEmployees(employees);
  if (result.warning) {
    showMessage(result.warning);
  }
} catch (error) {
  employees = [];
  renderEmployees(employees);
  showMessage(error instanceof EmployeeServiceError
    ? error.message
    : "Employee records could not be loaded.");
}

function updateView(updatedEmployees) {
  employees = updatedEmployees;
  renderEmployees(employees);
}

function clearFilters() {
  searchInput.value = "";
  departmentFilter.value = "";
}

function closeEditDialog() {
  editDialog.close();
  resetForm(editForm, editFormFields, editFormErrors);
}

employeeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = collectFormData(addFormFields);
  if (!validateForm(addFormFields, addFormErrors, data, employees)) {
    return;
  }

  try {
    updateView(addEmployee(data));
    resetForm(employeeForm, addFormFields, addFormErrors);
    clearFilters();
    renderEmployees(employees);
    showMessage(`${data.name} has been added to the team.`, "success");
    addFormFields.name.focus();
  } catch (error) {
    showMessage(error instanceof EmployeeServiceError
      ? error.message
      : "The employee could not be added.");
  }
});

Object.values(addFormFields).forEach((field) => {
  field.addEventListener("input", () => {
    const error = addFormErrors[field.name];
    if (error) {
      error.textContent = "";
      field.setAttribute("aria-invalid", "false");
    }
  });
});

searchInput.addEventListener("input", () => renderEmployees(employees));
departmentFilter.addEventListener("change", () => renderEmployees(employees));

document.querySelector("#clear-filters").addEventListener("click", () => {
  clearFilters();
  renderEmployees(employees);
  searchInput.focus();
});

employeeList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-employee-id]");
  if (!button) {
    return;
  }

  const employeeId = Number(button.dataset.employeeId);
  const employee = employees.find((entry) => entry.id === employeeId);
  if (!employee) {
    showMessage("That employee could not be found. Refresh the page and try again.");
    return;
  }

  if (button.classList.contains("edit-button")) {
    document.querySelector("#edit-employee-id").value = String(employee.id);
    resetForm(editForm, editFormFields, editFormErrors);
    Object.keys(editFormFields).forEach((key) => {
      editFormFields[key].value = String(employee[key]);
    });
    editDialog.showModal();
    editFormFields.name.focus();
    return;
  }

  if (window.confirm(`Delete ${employee.name} from the directory?`)) {
    try {
      updateView(deleteEmployee(employeeId));
      showMessage(`${employee.name} has been removed from the team.`, "success");
    } catch (error) {
      showMessage(error instanceof EmployeeServiceError
        ? error.message
        : "The employee could not be deleted.");
    }
  }
});

editForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const employeeId = Number(document.querySelector("#edit-employee-id").value);
  const data = collectFormData(editFormFields);
  if (!validateForm(editFormFields, editFormErrors, data, employees, employeeId)) {
    return;
  }

  try {
    updateView(updateEmployee(employeeId, data));
    closeEditDialog();
    showMessage(`${data.name}'s details have been updated.`, "success");
  } catch (error) {
    showMessage(error instanceof EmployeeServiceError
      ? error.message
      : "The employee could not be updated.");
  }
});

Object.values(editFormFields).forEach((field) => {
  field.addEventListener("input", () => {
    const error = editFormErrors[field.name];
    if (error) {
      error.textContent = "";
      field.setAttribute("aria-invalid", "false");
    }
  });
});

document.querySelector("#close-edit").addEventListener("click", closeEditDialog);
document.querySelector("#cancel-edit").addEventListener("click", closeEditDialog);
editDialog.addEventListener("click", (event) => {
  if (event.target === editDialog) {
    closeEditDialog();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});
