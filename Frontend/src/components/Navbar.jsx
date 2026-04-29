import { Link, NavLink } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            {/* Brand */}
            <div className="navbar-brand">
                <Link to="/">Destinova</Link>
            </div>

            {/* Links */}
            <div className="navbar-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => isActive ? "active" : ""}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/purpose"
                    className={({ isActive }) => isActive ? "active" : ""}
                >
                    Purpose
                </NavLink>
                <NavLink to='/admin' className={({ isActive }) => isActive ? "active" : ""}>
                    Admin
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;