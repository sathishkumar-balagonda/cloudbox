import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

function AdminDashboard() {

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <AdminSidebar />

            {/* MAIN */}

            <div className="main">

                <AdminHeader />

                <h2 className="page-title">
                    Admin Dashboard
                </h2>

                {/* OVERVIEW CARDS */}

                <div className="overview-cards">

                    <div className="card">
                        <h3>Total Users</h3>
                        <p>124</p>
                    </div>

                    <div className="card">
                        <h3>Total Files</h3>
                        <p>980</p>
                    </div>

                    <div className="card">
                        <h3>Storage Used</h3>
                        <p>41 GB</p>
                    </div>

                </div>

                {/* TABLE */}

                <div className="table-container">

                    <h3>
                        Recent Uploaded Files
                    </h3>

                    <table>

                        <thead>

                        <tr>

                            <th>File</th>
                            <th>User</th>
                            <th>Size</th>
                            <th>Date</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        <tr>

                            <td>report.pdf</td>
                            <td>John</td>
                            <td>2.3 MB</td>
                            <td>Today</td>

                            <td>

                                <button className="delete-btn">
                                    Delete
                                </button>

                            </td>

                        </tr>

                        <tr>

                            <td>image.png</td>
                            <td>Alice</td>
                            <td>1.2 MB</td>
                            <td>Yesterday</td>

                            <td>

                                <button className="delete-btn">
                                    Delete
                                </button>

                            </td>

                        </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default AdminDashboard;