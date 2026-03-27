import React from "react";
import "../styles/home.css";

import {
    FaCloudUploadAlt,
    FaShieldAlt,
    FaLaptop,
    FaUsers,
    FaFolderOpen,
    FaLock
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

/* IMPORT YOUR IMAGE */

import cloudImage from "../../assets/cloud-security.jpg";

function HomePage() {

    const navigate = useNavigate();

    return (
        <div className="home">

            {/* NAVBAR */}

            <div className="navbar">

                <div
                    className="logo"
                    onClick={() => navigate("/")}
                    style={{ cursor: "pointer" }}
                >
                    ☁ CloudBox
                </div>

                <div className="nav-links">

          <span onClick={() => navigate("/")}>
            Home
          </span>

                    <span>
            Features
          </span>

                    <span>
            Contact
          </span>

                    {/* LOGIN */}

                    <button
                        className="login-btn"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>

                    {/* REGISTER */}

                    <button
                        className="register-btn"
                        onClick={() => navigate("/register")}
                    >
                        Register
                    </button>

                </div>

            </div>

            {/* HERO */}

            <section className="hero">

                <div className="hero-left">

          <span className="badge">
            Secure • Reliable • Fast
          </span>

                    <h1>
                        Secure Cloud Storage
                        <br />
                        Powered by CloudBox
                    </h1>

                    <p>
                        CloudBox provides a reliable platform to store,
                        organize, and access your files securely.
                        Manage your data from anywhere with confidence.
                    </p>

                    <div className="hero-buttons">

                        <button
                            className="primary-btn"
                            onClick={() => navigate("/register")}
                        >
                            Get Started
                        </button>

                        <button
                            className="secondary-btn"
                            onClick={() => navigate("/login")}
                        >
                            Open Dashboard
                        </button>

                    </div>

                </div>

                {/* IMAGE */}

                <div className="hero-right">

                    <div className="image-card">

                        <img
                            src={cloudImage}
                            alt="CloudBox Security"
                        />

                    </div>

                </div>

            </section>

            {/* FEATURES */}

            <section className="features">

                <h2>
                    Why Choose CloudBox
                </h2>

                <div className="feature-cards">

                    <div className="feature-card">

                        <FaCloudUploadAlt className="feature-icon" />

                        <h3>
                            Fast Upload
                        </h3>

                        <p>
                            Upload and organize files quickly
                            using a simple and efficient interface.
                        </p>

                    </div>

                    <div className="feature-card">

                        <FaShieldAlt className="feature-icon" />

                        <h3>
                            Secure Storage
                        </h3>

                        <p>
                            Your files remain protected using
                            secure authentication and encryption.
                        </p>

                    </div>

                    <div className="feature-card">

                        <FaLaptop className="feature-icon" />

                        <h3>
                            Access Anywhere
                        </h3>

                        <p>
                            Access your files anytime from
                            desktop, mobile, or tablet devices.
                        </p>

                    </div>

                </div>

            </section>

            {/* HOW IT WORKS */}

            <section className="steps">

                <h2>
                    How CloudBox Works
                </h2>

                <div className="step-list">

                    <div className="step">

                        <FaUsers className="step-icon" />

                        <h3>
                            Create Account
                        </h3>

                        <p>
                            Register and create your CloudBox account.
                        </p>

                    </div>

                    <div className="step">

                        <FaFolderOpen className="step-icon" />

                        <h3>
                            Upload Files
                        </h3>

                        <p>
                            Upload documents, images,
                            and media securely.
                        </p>

                    </div>

                    <div className="step">

                        <FaLock className="step-icon" />

                        <h3>
                            Secure Access
                        </h3>

                        <p>
                            Access your files safely anytime.
                        </p>

                    </div>

                </div>

            </section>

            {/* CTA */}

            <section className="cta">

                <h2>
                    Start Managing Your Files with CloudBox
                </h2>

                <button
                    onClick={() => navigate("/register")}
                >
                    Get Started
                </button>

            </section>

            {/* FOOTER */}

            <footer className="footer">

                <p>
                    © 2026 CloudBox — Secure File Storage Platform
                </p>

            </footer>

        </div>
    );
}

export default HomePage;