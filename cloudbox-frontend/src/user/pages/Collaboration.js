import React from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

import {
    FaUser,
    FaUserPlus,
    FaTrash
} from "react-icons/fa";

function Collaboration() {

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <div className="page-header">

                    <h2 className="page-title">
                        Collaboration
                    </h2>

                    <button className="add-user-btn">

                        <FaUserPlus />

                        Add Collaborator

                    </button>

                </div>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Permission</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        <tr>

                            <td>

                                <FaUser className="file-icon" />

                                John Doe

                            </td>

                            <td>
                                john@example.com
                            </td>

                            <td>
                                Member
                            </td>

                            <td>

                                    <span className="status-badge status-success">

                                        Edit

                                    </span>

                            </td>

                            <td>

                                <FaTrash className="action-icon delete" />

                            </td>

                        </tr>

                        <tr>

                            <td>

                                <FaUser className="file-icon" />

                                Sarah Smith

                            </td>

                            <td>
                                sarah@example.com
                            </td>

                            <td>
                                Viewer
                            </td>

                            <td>

                                    <span className="status-badge status-warning">

                                        View

                                    </span>

                            </td>

                            <td>

                                <FaTrash className="action-icon delete" />

                            </td>

                        </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Collaboration;