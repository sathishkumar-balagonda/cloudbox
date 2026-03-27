import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

function Settings() {

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    Settings
                </h2>

                <div className="settings-container">

                    {/* PROFILE SETTINGS */}

                    <div className="settings-card">

                        <h3>
                            Profile Information
                        </h3>

                        <label>
                            Full Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter full name"
                        />

                        <label>
                            Email
                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                        />

                        <button className="save-btn">
                            Save Profile
                        </button>

                    </div>

                    {/* PASSWORD SETTINGS */}

                    <div className="settings-card">

                        <h3>
                            Change Password
                        </h3>

                        <label>
                            Current Password
                        </label>

                        <input
                            type="password"
                        />

                        <label>
                            New Password
                        </label>

                        <input
                            type="password"
                        />

                        <button className="save-btn">
                            Update Password
                        </button>

                    </div>

                    {/* NOTIFICATION SETTINGS */}

                    <div className="settings-card">

                        <h3>
                            Notifications
                        </h3>

                        <label>

                            <input type="checkbox" />

                            Email Notifications

                        </label>

                        <label>

                            <input type="checkbox" />

                            System Alerts

                        </label>

                        <button className="save-btn">
                            Save Preferences
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Settings;