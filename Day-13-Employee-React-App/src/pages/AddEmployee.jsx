import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import EmployeeForm from "../components/EmployeeForm";
import { addEmployee, getEmployees } from "../services/employeeService";

const departments = ["Engineering", "Finance", "HR", "IT", "Sales"];

function AddEmployee() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    getEmployees()
      .then(data => {
        if (active) {
          setEmployees(data);
        }
      })
      .catch(error => {
        if (active) {
          setLoadError(error.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  async function handleAddEmployee(employee) {
    const duplicateEmail = employees.some(existingEmployee => (
      existingEmployee.email.trim().toLocaleLowerCase()
      === employee.email.trim().toLocaleLowerCase()
    ));
    if (duplicateEmail) {
      throw new Error("That email address is already assigned to an employee.");
    }

    return addEmployee(employee);
  }

  function handleSuccess(createdEmployee) {
    navigate("/employees", { state: { createdEmployee } });
  }

  return (
    <main className="container api-page">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">＋</div>
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>Add an employee</h1>
          <p className="page-subtitle">Create a new employee record through the API.</p>
        </div>
      </header>

      {loadError && (
        <div className="api-message error" role="alert">
          <span>{loadError} Duplicate email validation is unavailable until the list can be loaded.</span>
          <button type="button" onClick={() => window.location.reload()}>Retry</button>
        </div>
      )}

      {loading ? (
        <p className="loading-state" role="status">Loading employees...</p>
      ) : (
        <EmployeeForm
          departments={departments}
          onAddEmployee={handleAddEmployee}
          onSuccess={handleSuccess}
        />
      )}

      <Link className="back-link" to="/employees">← Back to employees</Link>
    </main>
  );
}

export default AddEmployee;
