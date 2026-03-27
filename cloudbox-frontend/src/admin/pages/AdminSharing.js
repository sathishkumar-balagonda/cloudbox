import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

import {
    FaShareAlt,
    FaUser,
    FaTrash
} from "react-icons/fa";

function AdminSharing() {

    const sharedFiles = [

        {
            id: 1,
            file: "Project_Report.pdf",
            sharedBy: "John Doe",
            sharedWith: "Alice Smith",
            permission: "Read",
            date: "24 March, 2026"
        },

        {
            id: 2,
            file: "Design_File.fig",
            sharedBy: "Emily Davis",
            sharedWith: "Robert Brown",
            permission: "Write",
            date: "23 March, 2026"
        },

        {
            id: 3,
            file: "Budget.xlsx",
            sharedBy: "Alice Smith",
            sharedWith: "John Doe",
            permission: "Read",
            date: "22 March, 2026"
        }

    ];

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <AdminSidebar />

            {/* MAIN */}

            <div className="main">

                <AdminHeader />

                {/* PAGE TITLE */}

                <h2 className="page-title">

                    File Sharing Control

                </h2>

                {/* TABLE */}

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>File</th>

                            <th>Shared By</th>

                            <th>Shared With</th>

                            <th>Permission</th>

                            <th>Date</th>

                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {sharedFiles.map((item) => (

                            <tr key={item.id}>

                                <td>

                                    <FaShareAlt
                                        className="action-icon"
                                    />

                                    {item.file}

                                </td>

                                <td>

                                    <FaUser
                                        className="action-icon"
                                    />

                                    {item.sharedBy}

                                </td>

                                <td>

                                    <FaUser
                                        className="action-icon"
                                    />

                                    {item.sharedWith}

                                </td>

                                <td>

                                        <span
                                            className={
                                                item.permission === "Write"
                                                    ? "status-badge status-warning"
                                                    : "status-badge status-success"
                                            }
                                        >

                                            {item.permission}

                                        </span>

                                </td>

                                <td>

                                    {item.date}

                                </td>

                                <td>

                                    <FaTrash
                                        className="action-icon delete"
                                    />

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

export default AdminSharing;