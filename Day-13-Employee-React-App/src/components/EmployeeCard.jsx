function EmployeeCard({ employee, onDelete }) {
    return (
        <article className="employee-card">
            <div className="employee-avatar" aria-hidden="true">
                {employee.name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase()}
            </div>
            <div className="employee-details">
                <h3>{employee.name}</h3>
                <a href={`mailto:${employee.email}`}>{employee.email}</a>
            </div>
            <span className="department-badge">{employee.department}</span>
            <button
                className="delete-button"
                type="button"
                aria-label={`Delete ${employee.name}`}
                onClick={() => onDelete(employee.id)}
            >
                Delete
            </button>
        </article>
    );
}

export default EmployeeCard;