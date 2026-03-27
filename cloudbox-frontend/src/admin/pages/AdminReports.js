import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

import {
    FaUsers,
    FaFileAlt,
    FaDownload,
    FaChartBar
} from "react-icons/fa";

function AdminReports() {

    const reports = [

        {
            id: 1,
            name: "User Activity Report",
            type: "User",
            date: "24 March, 2026",
            size: "1.2 MB"
        },

        {
            id: 2,
            name: "File Usage Report",
            type: "Files",
            date: "23 March, 2026",
            size: "2.4 MB"
        },

        {
            id: 3,
            name: "Storage Summary",
            type: "Storage",
            date: "22 March, 2026",
            size: "950 KB"
        },

        {
            id: 4,
            name: "Security Audit Report",
            type: "Security",
            date: "21 March, 2026",
            size: "1.8 MB"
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

                    Reports & Analytics

                </h2>

                {/* SUMMARY CARDS */}

                <div className="overview-cards">

                    <div className="card">
                        <h3>Total Users</h3>
                        <p>
                            <FaUsers /> 124
                        </p>
                    </div>

                    <div className="card">
                        <h3>Total Files</h3>
                        <p>
                            <FaFileAlt /> 980
                        </p>
                    </div>

                    <div className="card">
                        <h3>Reports Generated</h3>
                        <p>
                            <FaChartBar /> 56
                        </p>
                    </div>

                </div>

                {/* REPORT TABLE */}

                <div className="table-container">

                    <h3>

                        Available Reports

                    </h3>

                    <table>

                        <thead>

                        <tr>

                            <th>Report Name</th>
                            <th>Type</th>
                            <th>Date Generated</th>
                            <th>Size</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {reports.map((report) => (

                            <tr key={report.id}>

                                <td>

                                    <FaFileAlt
                                        className="action-icon"
                                    />

                                    {report.name}

                                </td>

                                <td>

                                    {report.type}

                                </td>

                                <td>

                                    {report.date}

                                </td>

                                <td>

                                    {report.size}

                                </td>

                                <td>

                                    <FaDownload
                                        className="action-icon"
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

export default AdminReports;