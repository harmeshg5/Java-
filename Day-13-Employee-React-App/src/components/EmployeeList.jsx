import EmployeeCard from "./EmployeeCard";

function EmployeeList({ employees, onDelete }) {
    if (employees.length === 0) {
        return (
            <div className="empty-state">
                <span aria-hidden="true">⌕</span>
                <h3>No employees found</h3>
                <p>Try another search or add someone to the team.</p>
            </div>
        );
    }

    return (
        <div className="employee-list">
            {employees.map(employee => (
                <EmployeeCard
                    key={employee.id}
                    employee={employee}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}

export default EmployeeList;