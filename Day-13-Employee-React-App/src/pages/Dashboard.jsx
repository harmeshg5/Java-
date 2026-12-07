import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getEmployees } from "../services/employeeService";

function Dashboard() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setEmployees(await getEmployees());
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <main className="container api-page">
      <header className="page-header">
        <div className="brand-mark" aria-hidden="true">EM</div>
        <div>
          <p className="eyebrow">PEOPLE OPERATIONS</p>
          <h1>Employee dashboard</h1>
          <p className="page-subtitle">A quick overview of your team from the employee API.</p>
        </div>
      </header>

      {error && (
        <div className="api-message error" role="alert">
          <span>{error}</span>
          <button type="button" onClick={loadDashboard}>Retry</button>
        </div>
      )}

      {loading ? (
        <p className="loading-state" role="status">Loading dashboard...</p>
      ) : !error ? (
        <>
          <section className="dashboard" aria-label="Employee summary">
            <article className="stat-card">
              <span className="stat-icon people-icon" aria-hidden="true">♙</span>
              <div>
                <p>Total employees</p>
                <strong>{employees.length}</strong>
              </div>
            </article>
            <article className="stat-card">
              <span className="stat-icon department-icon" aria-hidden="true">▦</span>
              <div>
                <p>Departments</p>
                <strong>{new Set(employees.map(employee => employee.department)).size}</strong>
              </div>
            </article>
          </section>
          <section className="dashboard-callout">
            <div>
              <p className="eyebrow">TEAM DIRECTORY</p>
              <h2>Get to know your people</h2>
              <p>Browse employee details or add a new record.</p>
            </div>
            <div className="callout-actions">
              <Link className="secondary-button" to="/employees">View employees</Link>
              <Link className="primary-button" to="/employees/new">＋ Add employee</Link>
            </div>
          </section>
        </>
      ) : null}
    </main>
  );
}

export default Dashboard;