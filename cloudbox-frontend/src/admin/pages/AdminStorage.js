import React from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import "../../user/styles/dashboard.css";

import {
    FaImage,
    FaVideo,
    FaFileAlt,
    FaFolder
} from "react-icons/fa";

function AdminStorage() {

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <AdminSidebar />

            {/* MAIN */}

            <div className="main">

                <AdminHeader />

                {/* PAGE HEADER */}

                <h2 className="page-title">

                    Storage Monitoring

                </h2>

                {/* STORAGE PANEL */}

                <div className="content-layout">

                    {/* LEFT SIDE (OPTIONAL SUMMARY) */}

                    <div className="left-content">

                        <div className="overview-cards">

                            <div className="card">
                                <h3>Total Storage</h3>
                                <p>50 GB</p>
                            </div>

                            <div className="card">
                                <h3>Used Storage</h3>
                                <p>41 GB</p>
                            </div>

                            <div className="card">
                                <h3>Available</h3>
                                <p>9 GB</p>
                            </div>

                        </div>

                        <div className="table-container">

                            <h3>Storage by Users</h3>

                            <table>

                                <thead>

                                <tr>

                                    <th>User</th>
                                    <th>Used</th>
                                    <th>Remaining</th>

                                </tr>

                                </thead>

                                <tbody>

                                <tr>

                                    <td>John Doe</td>
                                    <td>10 GB</td>
                                    <td>40 GB</td>

                                </tr>

                                <tr>

                                    <td>Alice Smith</td>
                                    <td>8 GB</td>
                                    <td>42 GB</td>

                                </tr>

                                <tr>

                                    <td>Robert Brown</td>
                                    <td>15 GB</td>
                                    <td>35 GB</td>

                                </tr>

                                </tbody>

                            </table>

                        </div>

                    </div>

                    {/* RIGHT PANEL (REUSED EXACT UI) */}

                    <div className="right-panel">

                        <div className="storage">

                            <h3>Storage</h3>

                            <div className="gauge">

                                <div className="gauge-text">

                                    <h2>41 GB</h2>

                                    <p>of 50 GB used</p>

                                </div>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaImage className="storage-icon image" />

                                    <span>Images</span>

                                </div>

                                <span>6 GB</span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaVideo className="storage-icon media" />

                                    <span>Media</span>

                                </div>

                                <span>22 GB</span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaFileAlt className="storage-icon document" />

                                    <span>Documents</span>

                                </div>

                                <span>8 GB</span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaFolder className="storage-icon other" />

                                    <span>Other Files</span>

                                </div>

                                <span>5 GB</span>

                            </div>

                            <div className="upgrade">

                                <h4>Upgrade Storage</h4>

                                <p>Increase total capacity</p>

                                <button>Upgrade Plan</button>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminStorage;