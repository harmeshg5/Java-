const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "https://jsonplaceholder.typicode.com")
  .replace(/\/+$/, "");

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers
      }
    });
  } catch {
    throw new Error("Could not reach the employee API. Check your connection and API URL.");
  }

  if (!response.ok) {
    throw new Error(`Employee API request failed (${response.status} ${response.statusText}).`);
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    throw new Error("The employee API returned an invalid response.");
  }
}

function normalizeEmployee(employee) {
  if (!employee || (typeof employee.id !== "number" && typeof employee.id !== "string")
    || typeof employee.name !== "string" || typeof employee.email !== "string") {
    throw new Error("The employee API returned an employee with missing or invalid fields.");
  }

  return {
    id: employee.id,
    name: employee.name,
    email: employee.email,
    department: employee.department || employee.company?.name || "Unassigned"
  };
}

export async function getEmployees() {
  const data = await request("/users");
  if (!Array.isArray(data)) {
    throw new Error("The employee API response was not a list.");
  }
  return data.map(normalizeEmployee);
}

export async function addEmployee(employee) {
  const data = await request("/users", {
    method: "POST",
    body: JSON.stringify({
      name: employee.name.trim(),
      email: employee.email.trim(),
      department: employee.department,
      company: { name: employee.department }
    })
  });
  return normalizeEmployee(data);
}

export async function removeEmployee(id) {
  await request(`/users/${encodeURIComponent(id)}`, { method: "DELETE" });
}
