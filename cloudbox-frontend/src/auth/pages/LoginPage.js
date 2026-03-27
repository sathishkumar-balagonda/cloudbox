import React, { useState, useContext } from "react";

import "../styles/login.css";

import { FaEye, FaEyeSlash } from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";

function LoginPage() {

    const [showPassword, setShowPassword] = useState(false);

    const [role, setRole] = useState("user");

    const navigate = useNavigate();

    const { login } = useContext(AuthContext);

    const handleLogin = (e) => {

        e.preventDefault();

        login(role);

        if (role === "admin")
            navigate("/admin");

        else
            navigate("/dashboard");

    };

    return (

        <div className="login-container">

            <div className="login-card">

                <div
                    className="login-logo"
                    onClick={() => navigate("/")}
                    style={{ cursor: "pointer" }}
                >
                    ☁ CloudBox
                </div>

                <h2>Welcome Back</h2>

                <p className="login-subtitle">
                    Login to access your CloudBox account
                </p>

                <form
                    className="login-form"
                    onSubmit={handleLogin}
                >

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        required
                    />

                    <label>Password</label>

                    <div className="password-wrapper">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            required
                        />

                        <span
                            className="eye-icon"
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span>

                    </div>

                    {/* ROLE SELECT */}

                    <label>Select Role</label>

                    <select
                        value={role}
                        onChange={(e) =>
                            setRole(e.target.value)
                        }
                    >
                        <option value="user">
                            User
                        </option>

                        <option value="admin">
                            Admin
                        </option>
                    </select>

                    <div className="login-options">

                        <label className="remember">
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <span
                            className="forgot"
                            onClick={() =>
                                navigate("/forgot-password")
                            }
                        >
                            Forgot password?
                        </span>

                    </div>

                    <button
                        type="submit"
                        className="login-btn-main"
                    >
                        Login
                    </button>

                </form>

                <p className="register-text">

                    Don't have an account?

                    <span
                        className="register-link"
                        onClick={() =>
                            navigate("/register")
                        }
                    >
                        Register
                    </span>

                </p>

            </div>

        </div>

    );

}

export default LoginPage;