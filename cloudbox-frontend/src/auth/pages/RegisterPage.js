import React, { useState } from "react";
import "../styles/register.css";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function RegisterPage() {

    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    return (
        <div className="register-container">

            <div className="register-card">

                <div
                    className="register-logo"
                    onClick={() => navigate("/")}
                    style={{ cursor: "pointer" }}
                >
                    ☁ CloudBox
                </div>

                <h2>Create Your Account</h2>

                <p className="register-subtitle">
                    Register to start using CloudBox
                </p>

                <form className="register-form">

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                        required
                    />

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        required
                    />

                    <label>Phone Number</label>

                    <input
                        type="tel"
                        placeholder="Enter phone number"
                        pattern="[0-9]{10}"
                        maxLength="10"
                        required
                    />

                    <label>Age</label>

                    <input
                        type="number"
                        placeholder="Enter age"
                        min="10"
                        max="100"
                        required
                    />

                    <label>Password</label>

                    <div className="password-wrapper">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Create password"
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

                    <button
                        className="register-btn-main"
                        onClick={() => navigate("/login")}
                    >
                        Register
                    </button>

                </form>

                {/* LOGIN LINK */}

                <p className="login-text">

                    Already have an account?

                    <span
                        className="login-link"
                        onClick={() =>
                            navigate("/login")
                        }
                    >
            Login
          </span>

                </p>

            </div>

        </div>
    );
}

export default RegisterPage;