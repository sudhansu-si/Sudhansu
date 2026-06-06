import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { playSuccessSound } from "../utils/soundUtils";

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        confirmPassword: "",
        firstName: "",
        lastName: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);
    const speakRegistrationSuccess = (name) => {
    const speech = new SpeechSynthesisUtterance(
        `Congratulations ${name}, your registration has been completed successfully. Welcome to Cocktail Hub.`
    );

    speech.lang = "en-US";
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
};

    // Store for registered users (demo mode)
    const getRegisteredUsers = () => {
        const users = localStorage.getItem("registeredUsers");
        return users ? JSON.parse(users) : [];
    };

    const saveRegisteredUser = (user) => {
        const users = getRegisteredUsers();
        users.push(user);
        localStorage.setItem("registeredUsers", JSON.stringify(users));
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);

        // Validation
        if (!formData.email || !formData.password || !formData.confirmPassword) {
            setError("All fields are required");
            setLoading(false);
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            setLoading(false);
            return;
        }

        if (formData.password.length < 6) {
            setError("Password must be at least 6 characters long");
            setLoading(false);
            return;
        }

        if (!formData.email.includes("@")) {
            setError("Please enter a valid email address");
            setLoading(false);
            return;
        }

        try {
            // Check if email already exists
            const existingUsers = getRegisteredUsers();
            if (existingUsers.some(u => u.email === formData.email)) {
                setError("Email is already registered. Please login or use a different email.");
                setLoading(false);
                return;
            }

            // Try real backend first
            try {
                const response = await api.post("/auth/register", {
                    email: formData.email,
                    password: formData.password,
                    firstName: formData.firstName,
                    lastName: formData.lastName
                });

                setSuccess("Registration successful! Redirecting to login...");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            } catch (backendError) {
                // Fallback to demo registration
                const newUser = {
                    id: Date.now(),
                    email: formData.email,
                    password: formData.password,
                    firstName: formData.firstName,
                    lastName: formData.lastName
                };

                saveRegisteredUser(newUser);
                playSuccessSound();
                setSuccess("✅ Registration successful! Redirecting to login...");
                setTimeout(() => {
                    navigate("/login");
                }, 2000);
            }
        } catch (err) {
            setError(err.message || "Registration failed. Please try again.");
            console.error("Register error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid py-5" style={{ backgroundColor: "#f8f9fa", minHeight: "100vh", display: "flex", alignItems: "center" }}>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6">
                        <div className="card shadow-lg border-0">
                            <div className="card-body p-5">
                                <div className="text-center mb-4">
                                    <h1 style={{ fontSize: "3rem" }}>🍹</h1>
                                    <h2 className="text-danger">Create Account</h2>
                                    <p className="text-muted">Join Cocktail Hub</p>
                                </div>

                                {error && (
                                    <div className="alert alert-danger alert-dismissible fade show" role="alert">
                                        <strong>Error:</strong> {error}
                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={() => setError("")}
                                        ></button>
                                    </div>
                                )}

                                {success && (
                                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                                        {success}
                                    </div>
                                )}

                                <form onSubmit={handleRegister}>
                                    <div className="row">
                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="firstName" className="form-label">First Name</label>
                                            <input
                                                type="text"
                                                className="form-control form-control-lg"
                                                id="firstName"
                                                name="firstName"
                                                placeholder="John"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                            />
                                        </div>

                                        <div className="col-md-6 mb-3">
                                            <label htmlFor="lastName" className="form-label">Last Name</label>
                                            <input
                                                type="text"
                                                className="form-control form-control-lg"
                                                id="lastName"
                                                name="lastName"
                                                placeholder="Doe"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="email" className="form-label">Email Address *</label>
                                        <input
                                            type="email"
                                            className="form-control form-control-lg"
                                            id="email"
                                            name="email"
                                            placeholder="your.email@example.com"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label htmlFor="password" className="form-label">Password *</label>
                                        <input
                                            type="password"
                                            className="form-control form-control-lg"
                                            id="password"
                                            name="password"
                                            placeholder="Min 6 characters"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                        <small className="text-muted">At least 6 characters</small>
                                    </div>

                                    <div className="mb-4">
                                        <label htmlFor="confirmPassword" className="form-label">Confirm Password *</label>
                                        <input
                                            type="password"
                                            className="form-control form-control-lg"
                                            id="confirmPassword"
                                            name="confirmPassword"
                                            placeholder="Re-enter password"
                                            value={formData.confirmPassword}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="d-grid gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-success btn-lg"
                                            disabled={loading}
                                        >
                                            {loading ? "Creating Account..." : "✋ Register"}
                                        </button>
                                    </div>
                                </form>

                                <hr className="my-4" />

                                <div className="text-center">
                                    <p className="text-muted">Already have an account?</p>
                                    <Link to="/login" className="btn btn-outline-danger btn-sm">
                                        🔓 Login Here
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;
