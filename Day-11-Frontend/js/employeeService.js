const STORAGE_KEY = "people.employee-management.v1";

const starterEmployees = [
  { id: 1001, name: "Amelia Morgan", email: "amelia.morgan@acme.co", role: "Product Designer", department: "Design", salary: 78000 },
  { id: 1002, name: "Noah Williams", email: "noah.williams@acme.co", role: "Frontend Engineer", department: "Engineering", salary: 104000 },
  { id: 1003, name: "Sofia Chen", email: "sofia.chen@acme.co", role: "People Partner", department: "People & Culture", salary: 72000 },
  { id: 1004, name: "Leo Thompson", email: "leo.thompson@acme.co", role: "Product Manager", department: "Product", salary: 112000 },
  { id: 1005, name: "Priya Patel", email: "priya.patel@acme.co", role: "Brand Strategist", department: "Marketing", salary: 81000 }
];

export class EmployeeServiceError extends Error {
  constructor(message) {
    super(message);
    this.name = "EmployeeServiceError";
  }
}

function isValidEmployee(employee) {
  return employee !== null
    && typeof employee === "object"
    && Number.isSafeInteger(employee.id)
    && employee.id > 0
    && typeof employee.name === "string"
    && employee.name.trim().length >= 2
    && typeof employee.email === "string"
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(employee.email)
    && typeof employee.role === "string"
    && employee.role.trim().length > 0
    && typeof employee.department === "string"
    && employee.department.trim().length > 0
    && typeof employee.salary === "number"
    && Number.isFinite(employee.salary)
    && employee.salary >= 0;
}

function readEmployees() {
  let storedValue;
  try {
    storedValue = localStorage.getItem(STORAGE_KEY);
  } catch {
    throw new EmployeeServiceError("Employee storage is unavailable. Check your browser's site storage settings.");
  }

  if (storedValue === null) {
    writeEmployees(starterEmployees);
    return { employees: starterEmployees.map((employee) => ({ ...employee })), warning: "" };
  }

  try {
    const employees = JSON.parse(storedValue);
    if (!Array.isArray(employees) || !employees.every(isValidEmployee)) {
      return {
        employees: starterEmployees.map((employee) => ({ ...employee })),
        warning: "Saved employee data is invalid. The sample team is shown; the saved data has not been changed."
      };
    }

    const emailSet = new Set();
    const idSet = new Set();
    for (const employee of employees) {
      const email = employee.email.trim().toLocaleLowerCase();
      if (emailSet.has(email) || idSet.has(employee.id)) {
        return {
          employees: starterEmployees.map((entry) => ({ ...entry })),
          warning: "Saved employee data contains duplicate IDs or emails. The sample team is shown; the saved data has not been changed."
        };
      }
      emailSet.add(email);
      idSet.add(employee.id);
    }
    return { employees, warning: "" };
  } catch (error) {
    if (error instanceof EmployeeServiceError) {
      throw error;
    }
    if (!(error instanceof SyntaxError)) {
      throw error;
    }
    return {
      employees: starterEmployees.map((employee) => ({ ...employee })),
      warning: "Saved employee data could not be read. The sample team is shown; the saved data has not been changed."
    };
  }
}

function writeEmployees(employees) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(employees));
  } catch {
    throw new EmployeeServiceError("Changes could not be saved to this browser. Check available site storage and try again.");
  }
}

function validateEmployeeData(data, existingEmployees, excludedId = null) {
  const employee = {
    id: excludedId ?? 1,
    name: data.name,
    email: data.email,
    role: data.role,
    department: data.department,
    salary: data.salary
  };
  if (!isValidEmployee(employee)) {
    throw new EmployeeServiceError("Employee details are invalid. Check the name, email, job title, department, and salary.");
  }

  const email = employee.email.trim().toLocaleLowerCase();
  if (existingEmployees.some((existing) => existing.id !== excludedId && existing.email.trim().toLocaleLowerCase() === email)) {
    throw new EmployeeServiceError("That email address is already assigned to another employee.");
  }

  return {
    name: employee.name.trim().replace(/\s+/g, " "),
    email: employee.email.trim(),
    role: employee.role.trim(),
    department: employee.department.trim(),
    salary: employee.salary
  };
}

export function getEmployees() {
  return readEmployees();
}

export function addEmployee(data) {
  const { employees } = readEmployees();
  const validatedData = validateEmployeeData(data, employees);
  const nextId = employees.reduce((highestId, employee) => Math.max(highestId, employee.id), 1000) + 1;
  const updatedEmployees = [...employees, { id: nextId, ...validatedData }];
  writeEmployees(updatedEmployees);
  return updatedEmployees;
}

export function updateEmployee(id, data) {
  const { employees } = readEmployees();
  if (!employees.some((employee) => employee.id === id)) {
    throw new EmployeeServiceError("That employee could not be found. Refresh the page and try again.");
  }
  const validatedData = validateEmployeeData(data, employees, id);
  const updatedEmployees = employees.map((employee) => (
    employee.id === id ? { id, ...validatedData } : employee
  ));
  writeEmployees(updatedEmployees);
  return updatedEmployees;
}

export function deleteEmployee(id) {
  const { employees } = readEmployees();
  if (!employees.some((employee) => employee.id === id)) {
    throw new EmployeeServiceError("That employee could not be found. Refresh the page and try again.");
  }
  const updatedEmployees = employees.filter((employee) => employee.id !== id);
  writeEmployees(updatedEmployees);
  return updatedEmployees;
}
