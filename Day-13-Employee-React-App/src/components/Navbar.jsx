import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="site-header">
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink className="nav-brand" to="/">People<span>.</span></NavLink>
        <div className="nav-links">
          <NavLink end to="/">Dashboard</NavLink>
          <NavLink to="/employees">Employees</NavLink>
          <NavLink className="nav-add-link" to="/employees/new">＋ Add employee</NavLink>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;