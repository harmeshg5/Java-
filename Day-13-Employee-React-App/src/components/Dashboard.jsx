function Dashboard({ employees }) {
    const departments = new Set(employees.map(employee => employee.department));

    return (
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
                    <strong>{departments.size}</strong>
                </div>
            </article>
        </section>
    );
}

export default Dashboard;