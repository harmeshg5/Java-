import { useState } from "react";

function EmployeeForm({ departments, onAddEmployee, onSuccess }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState(departments[0] ?? "");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();

        const normalizedName = name.trim().replace(/\s+/g, " ");
        const normalizedEmail = email.trim();

        if (normalizedName.length < 2) {
            setError("Enter a name with at least two characters.");
            return;
        }

        setError("");
        setSubmitting(true);
        try {
            const createdEmployee = await onAddEmployee({
                name: normalizedName,
                email: normalizedEmail,
                department
            });
            setName("");
            setEmail("");
            setDepartment(departments[0] ?? "");
            onSuccess?.(createdEmployee);
        } catch (submitError) {
            setError(submitError instanceof Error
                ? submitError.message
                : "The employee could not be added.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <form className="employee-form" onSubmit={handleSubmit}>
            <div className="form-heading">
                <div>
                    <p className="eyebrow">GROW YOUR TEAM</p>
                    <h2>Add an employee</h2>
                </div>
            </div>
            <div className="form-grid">
                <label className="form-field">
                    <span>Full name</span>
                    <input
                        autoComplete="name"
                        maxLength={60}
                        minLength={2}
                        placeholder="e.g. Alex Morgan"
                        required
                        value={name}
                        onChange={event => {
                            setName(event.target.value);
                        }}
                    />
                </label>
                <label className="form-field">
                    <span>Work email</span>
                    <input
                        autoComplete="email"
                        maxLength={254}
                        placeholder="alex@company.com"
                        required
                        type="email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                    />
                </label>
                <label className="form-field">
                    <span>Department</span>
                    <select
                        required
                        value={department}
                        onChange={event => setDepartment(event.target.value)}
                    >
                        {departments.map(item => (
                            <option key={item} value={item}>{item}</option>
                        ))}
                    </select>
                </label>
                <button className="primary-button add-button" type="submit" disabled={submitting}>
                    <span aria-hidden="true">＋</span> {submitting ? "Adding..." : "Add employee"}
                </button>
            </div>
            {error && <p className="form-error" role="alert">{error}</p>}
        </form>
    );
}

export default EmployeeForm;