import React from "react";

import {
    FaHome,
    FaFolder,
    FaUpload,
    FaShareAlt,
    FaUserFriends,
    FaFolderOpen,
    FaUsers,
    FaHistory,
    FaCog,
    FaPlus
} from "react-icons/fa";

import {
    useNavigate,
    useLocation
} from "react-router-dom";

import "../styles/dashboard.css";

function Sidebar() {

    const navigate = useNavigate();

    const location = useLocation();

    return (

        <div className="sidebar">

            {/* LOGO */}

            <h2 className="logo">
                Cloud Box
            </h2>

            {/* MENU */}

            <ul className="menu">

                {/* DASHBOARD */}

                <li
                    className={
                        location.pathname === "/dashboard"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/dashboard")}
                >
                    <FaHome />
                    Dashboard
                </li>

                {/* MY FILES */}

                <li
                    className={
                        location.pathname === "/my-files"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/my-files")}
                >
                    <FaFolder />
                    My Files
                </li>

                {/* UPLOAD FILE */}

                <li
                    className={
                        location.pathname === "/upload"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/upload")}
                >
                    <FaUpload />
                    Upload File
                </li>

                {/* SHARED WITH ME */}

                <li
                    className={
                        location.pathname === "/shared-with-me"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/shared-with-me")}
                >
                    <FaShareAlt />
                    Shared With Me
                </li>

                {/* SHARED BY ME */}

                <li
                    className={
                        location.pathname === "/shared-by-me"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/shared-by-me")}
                >
                    <FaUserFriends />
                    Shared By Me
                </li>

                {/* MY FOLDERS */}

                <li
                    className={
                        location.pathname === "/folders"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/folders")}
                >
                    <FaFolderOpen />
                    My Folders
                </li>

                {/* COLLABORATION */}

                <li
                    className={
                        location.pathname === "/collaboration"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/collaboration")}
                >
                    <FaUsers />
                    Collaboration
                </li>

                {/* ACTIVITY HISTORY */}

                <li
                    className={
                        location.pathname === "/activity"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/activity")}
                >
                    <FaHistory />
                    Activity History
                </li>

                {/* SETTINGS */}

                <li
                    className={
                        location.pathname === "/settings"
                            ? "active"
                            : ""
                    }
                    onClick={() => navigate("/settings")}
                >
                    <FaCog />
                    Settings
                </li>

            </ul>

            {/* CREATE BUTTON */}

            <button
                className="create-btn"
                onClick={() => navigate("/upload")}
            >
                <FaPlus />
                Create New
            </button>

        </div>

    );

}

export default Sidebar;