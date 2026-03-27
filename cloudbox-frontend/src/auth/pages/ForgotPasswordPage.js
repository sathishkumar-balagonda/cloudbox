import React from "react";
import "../styles/login.css";
import { useNavigate } from "react-router-dom";

function ForgotPasswordPage() {

    const navigate = useNavigate();

    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-logo">
                    ☁ CloudBox
                </div>

                <h2>Reset Password</h2>

                <p className="login-subtitle">
                    Enter your email to reset password
                </p>

                <input
                    type="email"
                    placeholder="Enter your email"
                />

                <button className="login-btn-main">
                    Send Reset Link
                </button>

                <p className="register-text">

                    Back to

                    <span
                        className="register-link"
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

export default ForgotPasswordPage;