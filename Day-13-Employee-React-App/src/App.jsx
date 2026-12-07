import { useMemo, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import Dashboard from "./components/Dashboard";
import "./App.css";

const departments = ["Engineering", "Finance", "HR", "IT", "Sales"];

function App() {
    const [employees, setEmployees] = useState([
        {
            id: 1,
            name: "Rahul Sharma",
            email: "rahul.sharma@example.com",
            department: "IT"
        },
        {
            id: 2,
            name: "Priya Patel",
            email: "priya@example.com",
            department: "HR"
        },
        {
            id: 3,
            name: "Ava Chen",
            email: "ava.chen@example.com",
            department: "Engineering"
        },
        {
            id: 4,
            name: "Mateo Garcia",
            email: "mateo.garcia@example.com",
            department: "Finance"
        },
        {
            id: 5,
            name: "Zara Ahmed",
            email: "zara.ahmed@example.com",
            department: "Sales"
        }
    ]);

    const [search, setSearch] = useState("");
    const [department, setDepartment] = useState("All");
    const [message, setMessage] = useState(null);

    function addEmployee(employee) {
        const normalizedEmail = employee.email.trim().toLocaleLowerCase();
        const exists = employees.some(existingEmployee =>
            existingEmployee.email.toLocaleLowerCase() === normalizedEmail
        );

        if (exists) {
            setMessage({
                type: "error",
                text: "That email address is already assigned to an employee."
            });
            return false;
        }

        setEmployees(previous => {
            const nextId = previous.reduce(
                (highestId, currentEmployee) => Math.max(highestId, currentEmployee.id),
                0
            ) + 1;
            return [...previous, { ...employee, id: nextId }];
        });
        setMessage({ type: "success", text: `${employee.name} was added successfully.` });
        return true;
    }

    function deleteEmployee(id) {
        const employee = employees.find(currentEmployee => currentEmployee.id === id);
        setEmployees(previous => previous.filter(currentEmployee => currentEmployee.id !== id));
        if (employee) {
            setMessage({ type: "success", text: `${employee.name} was removed from the directory.` });
        }
    }

    const filteredEmployees = useMemo(() => employees.filter(employee => {
        const matchesSearch = employee.name.toLocaleLowerCase().includes(search.trim().toLocaleLowerCase());
        const matchesDepartment = department === "All" || employee.department === department;
        return matchesSearch && matchesDepartment;
    }), [employees, search, department]);

    return (
        <main className="container">
            <header className="page-header">
                <div className="brand-mark" aria-hidden="true">EM</div>
                <div>
                    <p className="eyebrow">PEOPLE OPERATIONS</p>
                    <h1>Employee Management</h1>
                    <p className="page-subtitle">A clear view of the people behind the work.</p>
                </div>
            </header>

            {message && (
                <div className={`status-message ${message.type}`} role="status" aria-live="polite">
                    <span>{message.text}</span>
                    <button
                        className="dismiss-message"
                        type="button"
                        aria-label="Dismiss message"
                        onClick={() => setMessage(null)}
                    >
                        ×
                    </button>
                </div>
            )}

            <Dashboard employees={employees} />
            <EmployeeForm
                departments={departments}
                onAddEmployee={addEmployee}
            />

            <section className="directory-section" aria-labelledby="directory-title">
                <div className="section-heading">
                    <div>
                        <p className="eyebrow">YOUR TEAM</p>
                        <h2 id="directory-title">Employee directory</h2>
                    </div>
                    <span className="directory-count">
                        {filteredEmployees.length} {filteredEmployees.length === 1 ? "person" : "people"}
                    </span>
                </div>

                <div className="directory-toolbar">
                    <label className="search-control">
                        <span className="visually-hidden">Search by employee name</span>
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
                        <select
                            value={department}
                            onChange={event => setDepartment(event.target.value)}
                        >
                            <option value="All">All departments</option>
                            {departments.map(item => (
                                <option key={item} value={item}>{item}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <EmployeeList
                    employees={filteredEmployees}
                    onDelete={deleteEmployee}
                />
            </section>

            <footer className="page-footer">Employee Management System <span>•</span> React practice project</footer>
        </main>
    );
}

export default App;