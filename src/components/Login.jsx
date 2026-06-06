import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { playSuccessSound } from "../utils/soundUtils";


function Login({ onLoginSuccess }) {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    //Add language state for voice welcome
    const [language, setLanguage] = useState("en");

    // Voice Welcome Function
    const speakWelcome = (name) => {
    const speech = new SpeechSynthesisUtterance();

    if (language === "hi") {
        speech.text = `नमस्ते ${name}, Cocktail Hub में आपका स्वागत है`;
        speech.lang = "hi-IN";
    }
    else if (language === "de") {
        speech.text = `Willkommen ${name} bei Cocktail Hub`;
        speech.lang = "de-DE";
    }
    else if (language === "fr") {
        speech.text = `Bienvenue ${name} sur Cocktail Hub`;
        speech.lang = "fr-FR";
    }
    else {
        speech.text = `Welcome ${name} to Cocktail Hub`;
        speech.lang = "en-US";
    }

    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
};
    // Demo credentials
    const DEMO_EMAIL = "demo@cocktail.com";
    const DEMO_PASSWORD = "password123";

    const getRegisteredUsers = () => {
        const users = localStorage.getItem("registeredUsers");
        return users ? JSON.parse(users) : [];
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const registeredUsers = getRegisteredUsers();

            const user = registeredUsers.find(
                (u) =>
                    u.email === email &&
                    u.password === password
            );

            try {
                const response = await api.post(
                    "/auth/login",
                    {
                        email,
                        password
                    }
                );

                playSuccessSound();

                const {
                    token,
                    user: backendUser
                } = response.data;

                localStorage.setItem(
                    "authToken",
                    token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(backendUser)
                );

                // Speak Welcome Message
                speakWelcome(
                    backendUser.firstName
                );

                onLoginSuccess({
                    token,
                    user: backendUser
                });

                navigate("/");
            }
            catch (backendError) {

                if (user) {

                    playSuccessSound();

                    const demoToken =
                        `token_${Date.now()}`;

                    localStorage.setItem(
                        "authToken",
                        demoToken
                    );

                    localStorage.setItem(
                        "user",
                        JSON.stringify(user)
                    );

                    // Speak Welcome Message
                    speakWelcome(
                        user.firstName
                    );

                    

                    onLoginSuccess({
                        token: demoToken,
                        user
                    });

                    navigate("/");
                }
                else if (
                    email === DEMO_EMAIL &&
                    password === DEMO_PASSWORD
                ) {

                    playSuccessSound();

                    const demoToken =
                        "demo_token_12345";

                    const demoUser = {
                        email: DEMO_EMAIL,
                        id: 1,
                        firstName: "Demo",
                        lastName: "User"
                    };

                    localStorage.setItem(
                        "authToken",
                        demoToken
                    );

                    localStorage.setItem(
                        "user",
                        JSON.stringify(demoUser)
                    );

                    // Speak Welcome Message
                    speakWelcome(
                        demoUser.firstName
                    );

                    onLoginSuccess({
                        token: demoToken,
                        user: demoUser
                    });

                    navigate("/");
                }
                else {
                    setError(
                        "Invalid email or password. Please try again or register."
                    );
                }
            }
        }
        catch (err) {

            setError(
                err.message ||
                "Login failed. Please try again."
            );

            console.error(
                "Login error:",
                err
            );
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div
            className="container-fluid py-5"
            style={{
                backgroundColor: "#f8f9fa",
                minHeight: "100vh",
                display: "flex",
                alignItems: "center"
            }}
        >
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5">

                        <div className="card shadow-lg border-0">

                            <div className="card-body p-5">

                                <div className="text-center mb-4">
                                    <h1
                                        style={{
                                            fontSize: "3rem"
                                        }}
                                    >
                                        🍹
                                    </h1>

                                    <h2 className="text-danger">
                                        Cocktail Hub
                                    </h2>

                                    <p className="text-muted">
                                        Manage your favorite cocktails
                                    </p>
                                </div>

                                {error && (
                                    <div
                                        className="alert alert-danger alert-dismissible fade show"
                                        role="alert"
                                    >
                                        <strong>
                                            Error:
                                        </strong>{" "}
                                        {error}

                                        <button
                                            type="button"
                                            className="btn-close"
                                            onClick={() =>
                                                setError("")
                                            }
                                        ></button>
                                    </div>
                                )}

                                <form
                                    onSubmit={
                                        handleLogin
                                    }
                                >

                                    <div className="mb-3">
                                        <label
                                            htmlFor="email"
                                            className="form-label"
                                        >
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            className="form-control form-control-lg"
                                            id="email"
                                            placeholder="Enter your email"
                                            value={email}
                                            onChange={(e) =>
                                                setEmail(
                                                    e.target.value
                                                )
                                            }
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
    <label
        htmlFor="password"
        className="form-label"
    >
        Password
    </label>

    <input
        type="password"
        className="form-control form-control-lg"
        id="password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) =>
            setPassword(
                e.target.value
            )
        }
        required
    />
</div>
<div className="text-end mb-3">
    <Link
        to="/forgot-password"
        className="text-decoration-none"
    >
        Forgot Password?
    </Link>
</div>

<div className="mb-3">
    <label className="form-label">
        Select Language
    </label>

    <select
        className="form-select"
        value={language}
        onChange={(e) =>
            setLanguage(e.target.value)
        }
    >
        <option value="en">
            English
        </option>

        <option value="hi">
            Hindi
        </option>

        <option value="de">
            German
        </option>

        <option value="fr">
            French
        </option>
    </select>
</div>
                                    <div className="d-grid gap-2">
                                        <button
                                            type="submit"
                                            className="btn btn-danger btn-lg"
                                            disabled={
                                                loading
                                            }
                                        >
                                            {loading
                                                ? "Logging in..."
                                                : "🔓 Login"}
                                        </button>
                                    </div>
                                    

                                </form>

                                <hr className="my-4" />

                                <div className="text-center">

                                    <p className="text-muted small mb-3">
                                        Demo Credentials:
                                    </p>

                                    <p className="small">
                                        Email:
                                        <code>
                                            {" "}
                                            demo@cocktail.com
                                        </code>
                                    </p>

                                    <p className="small mb-3">
                                        Password:
                                        <code>
                                            {" "}
                                            password123
                                        </code>
                                    </p>

                                    <p className="text-muted small">
                                        Don't have an account?
                                    </p>

                                    <Link
                                        to="/register"
                                        className="btn btn-outline-success btn-sm"
                                    >
                                        ✍️ Register Here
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

export default Login;