import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

function AdminSettings() {

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <AdminSidebar />

            {/* MAIN */}

            <div className="main">

                <AdminHeader />

                {/* PAGE TITLE */}

                <h2 className="page-title">

                    Admin Settings

                </h2>

                {/* SETTINGS GRID */}

                <div className="settings-container">

                    {/* PROFILE SETTINGS */}

                    <div className="settings-card">

                        <h3>

                            Profile Settings

                        </h3>

                        <label>

                            Admin Name

                        </label>

                        <input
                            type="text"
                            placeholder="Enter name"
                        />

                        <label>

                            Email Address

                        </label>

                        <input
                            type="email"
                            placeholder="Enter email"
                        />

                        <button className="save-btn">

                            Save Changes

                        </button>

                    </div>

                    {/* SECURITY SETTINGS */}

                    <div className="settings-card">

                        <h3>

                            Security Settings

                        </h3>

                        <label>

                            Change Password

                        </label>

                        <input
                            type="password"
                            placeholder="New password"
                        />

                        <label>

                            Confirm Password

                        </label>

                        <input
                            type="password"
                            placeholder="Confirm password"
                        />

                        <button className="save-btn">

                            Update Password

                        </button>

                    </div>

                    {/* SYSTEM SETTINGS */}

                    <div className="settings-card">

                        <h3>

                            System Settings

                        </h3>

                        <label>

                            Storage Limit (GB)

                        </label>

                        <input
                            type="number"
                            placeholder="Enter storage limit"
                        />

                        <label>

                            User Limit

                        </label>

                        <input
                            type="number"
                            placeholder="Enter user limit"
                        />

                        <button className="save-btn">

                            Save Settings

                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminSettings;