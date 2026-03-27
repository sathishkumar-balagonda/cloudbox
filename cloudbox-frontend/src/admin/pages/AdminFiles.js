import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

import {
    FaTrash,
    FaDownload,
    FaFileAlt
} from "react-icons/fa";

function AdminFiles() {

    const files = [

        {
            id: 1,
            name: "Report.pdf",
            user: "John Doe",
            size: "2.3 MB",
            date: "24 March, 2026"
        },

        {
            id: 2,
            name: "Image.png",
            user: "Alice Smith",
            size: "1.2 MB",
            date: "23 March, 2026"
        },

        {
            id: 3,
            name: "Backup.zip",
            user: "Robert Brown",
            size: "5 MB",
            date: "22 March, 2026"
        },

        {
            id: 4,
            name: "Video.mp4",
            user: "Emily Davis",
            size: "15 MB",
            date: "21 March, 2026"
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

                        File Management

                    </h2>

                </div>

                {/* TABLE */}

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>File</th>

                            <th>Uploaded By</th>

                            <th>Size</th>

                            <th>Date</th>

                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {files.map((file) => (

                            <tr key={file.id}>

                                <td>

                                    <FaFileAlt
                                        className="action-icon"
                                    />

                                    {file.name}

                                </td>

                                <td>

                                    {file.user}

                                </td>

                                <td>

                                    {file.size}

                                </td>

                                <td>

                                    {file.date}

                                </td>

                                <td>

                                    <FaDownload
                                        className="action-icon"
                                    />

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

export default AdminFiles;