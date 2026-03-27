import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

import {
    FaUpload,
    FaTrash,
    FaShareAlt,
    FaUserPlus
} from "react-icons/fa";

function ActivityHistory() {

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    Activity History
                </h2>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>Action</th>
                            <th>User</th>
                            <th>File</th>
                            <th>Date</th>

                        </tr>

                        </thead>

                        <tbody>

                        <tr>

                            <td>
                                <FaUpload className="action-icon" />
                                Uploaded
                            </td>

                            <td>Michel Raj</td>

                            <td>report.pdf</td>

                            <td>Today</td>

                        </tr>

                        <tr>

                            <td>
                                <FaTrash className="action-icon delete" />
                                Deleted
                            </td>

                            <td>Michel Raj</td>

                            <td>image.png</td>

                            <td>Yesterday</td>

                        </tr>

                        <tr>

                            <td>
                                <FaShareAlt className="action-icon" />
                                Shared
                            </td>

                            <td>Michel Raj</td>

                            <td>presentation.ppt</td>

                            <td>2 days ago</td>

                        </tr>

                        <tr>

                            <td>
                                <FaUserPlus className="action-icon" />
                                New User Registered
                            </td>

                            <td>Admin</td>

                            <td>-</td>

                            <td>3 days ago</td>

                        </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default ActivityHistory;