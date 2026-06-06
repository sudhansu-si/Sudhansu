import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ user, onLogout }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
        onLogout();
        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark" style={{ backgroundColor: "#d32f2f" }}>
            <div className="container-fluid">
                <a className="navbar-brand" href="/">
                    🍹 Cocktail Hub
                </a>
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <span className="nav-link">
                                👤 {user?.email || "User"}
                            </span>
                        </li>
                        <li className="nav-item">
                            <button
                                className="btn btn-warning btn-sm"
                                onClick={handleLogout}
                            >
                                🚪 Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
