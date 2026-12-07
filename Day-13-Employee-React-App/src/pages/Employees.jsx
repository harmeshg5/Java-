import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import EmployeeList from "../components/EmployeeList";
import { getEmployees, removeEmployee } from "../services/employeeService";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [message, setMessage] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const createdEmployeeRef = useRef(location.state?.createdEmployee ?? null);
  const requestIdRef = useRef(0);

  const loadEmployees = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError("");
    try {
      const data = await getEmployees();
      if (requestId !== requestIdRef.current) {
        return;
      }
      const createdEmployee = createdEmployeeRef.current;
      const loadedEmployees = createdEmployee
        && !data.some(employee => String(employee.id) === String(createdEmployee.id))
        ? [...data, createdEmployee]
        : data;
      setEmployees(loadedEmployees);
      if (createdEmployee) {
        createdEmployeeRef.current = null;
        setMessage(`${createdEmployee.name} was added successfully.`);
        navigate(location.pathname, { replace: true, state: null });
      }
    } catch (loadError) {
      if (requestId === requestIdRef.current) {
        setError(loadError.message);
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [location.pathname, navigate]);

  useEffect(() => {
    loadEmployees();
    return () => {
      requestIdRef.current += 1;
    };
  }, [loadEmployees]);

  async function handleDelete(id) {
    const employee = employees.find(currentEmployee => String(currentEmployee.id) === String(id));
    if (!employee || !window.confirm(`Delete ${employee.name} from the employee directory?`)) {
      return;
    }

    setError("");
    try {
      await removeEmployee(id);
      setEmployees(previous => previous.filter(currentEmployee => String(currentEmployee.id) !== String(id)));
      setMessage(`${employee.name} was deleted successfully.`);
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  const departments = useMemo(
    () => [...new Set(employees.map(employee => employee.department))].sort(),
    [employees]
  );
  const filteredEmployees = useMemo(() => employees.filter(employee => {
    const matchesSearch = employee.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
    const matchesDepartment = department === "All" || employee.department === department;
    return matchesSearch && matchesDepartment;
  }), [employees, search, department]);

  return (
    <main className="container api-page">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">👥</div>
        <div>
          <p className="eyebrow">YOUR TEAM</p>
          <h1>Employees</h1>
          <p className="page-subtitle">Browse employee records provided by the API.</p>
        </div>
        <Link className="primary-button header-action" to="/employees/new">＋ Add employee</Link>
      </header>

      {message && <p className="api-message success" role="status">{message}</p>}
      {error && (
        <div className="api-message error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={loadEmployees}>Retry</button>
        </div>
      )}

      <section className="directory-section" aria-labelledby="employee-directory-heading">
        <div className="section-heading">
          <div>
            <p className="eyebrow">DIRECTORY</p>
            <h2 id="employee-directory-heading">
              {loading ? "Loading employees..." : `${filteredEmployees.length} ${filteredEmployees.length === 1 ? "employee" : "employees"}`}
            </h2>
          </div>
        </div>

        <div className="directory-toolbar">
          <label className="search-control">
            <span className="visually-hidden">Search employees by name</span>
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search by name..."
              value={search}
              onChange={event => setSearch(event.target.value)}
            />
          </label>
          <label className="filter-control">
            <span className="visually-hidden">Filter by department</span>
            <select value={department} onChange={event => setDepartment(event.target.value)}>
              <option value="All">All departments</option>
              {departments.map(item => <option key={item} value={item}>{item}</option>)}
            </select>
          </label>
        </div>

        {loading ? (
          <p className="loading-state" role="status">Loading employees...</p>
        ) : !error ? (
          <EmployeeList employees={filteredEmployees} onDelete={handleDelete} />
        ) : null}
      </section>
    </main>
  );
}

export default Employees;