import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

import {
    FaUserShield,
    FaSignInAlt,
    FaSignOutAlt
} from "react-icons/fa";

function AdminLogs() {

    const logs = [

        {
            id: 1,
            user: "John Doe",
            action: "Login",
            ip: "192.168.1.10",
            date: "24 March, 2026",
            status: "Success"
        },

        {
            id: 2,
            user: "Alice Smith",
            action: "Logout",
            ip: "192.168.1.12",
            date: "24 March, 2026",
            status: "Success"
        },

        {
            id: 3,
            user: "Robert Brown",
            action: "Login",
            ip: "192.168.1.20",
            date: "23 March, 2026",
            status: "Failed"
        },

        {
            id: 4,
            user: "Emily Davis",
            action: "Password Change",
            ip: "192.168.1.25",
            date: "23 March, 2026",
            status: "Success"
        }

    ];

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <AdminSidebar />

            {/* MAIN */}

            <div className="main">

                <AdminHeader />

                {/* PAGE HEADER */}

                <div className="page-header">

                    <h2 className="page-title">

                        Authentication Logs

                    </h2>

                </div>

                {/* TABLE */}

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>User</th>

                            <th>Action</th>

                            <th>IP Address</th>

                            <th>Date</th>

                            <th>Status</th>

                        </tr>

                        </thead>

                        <tbody>

                        {logs.map((log) => (

                            <tr key={log.id}>

                                <td>

                                    <FaUserShield
                                        className="action-icon"
                                    />

                                    {log.user}

                                </td>

                                <td>

                                    {log.action === "Login" ? (
                                        <FaSignInAlt
                                            className="action-icon"
                                        />
                                    ) : (
                                        <FaSignOutAlt
                                            className="action-icon"
                                        />
                                    )}

                                    {log.action}

                                </td>

                                <td>

                                    {log.ip}

                                </td>

                                <td>

                                    {log.date}

                                </td>

                                <td>

                                        <span
                                            className={
                                                log.status === "Success"
                                                    ? "status-badge status-success"
                                                    : "status-badge status-danger"
                                            }
                                        >

                                            {log.status}

                                        </span>

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default AdminLogs;