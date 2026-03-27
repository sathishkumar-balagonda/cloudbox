import React from "react";
import { Link, useLocation } from "react-router-dom";

import {
    FaHome,
    FaUsers,
    FaLock,
    FaFolder,
    FaShareAlt,
    FaHdd,
    FaChartBar,
    FaCog,
    FaPlus
} from "react-icons/fa";

import "../../user/styles/dashboard.css";

function AdminSidebar() {

    const location = useLocation();

    const menuItems = [

        {
            name: "Dashboard",
            icon: <FaHome />,
            path: "/admin"
        },

        {
            name: "User Management",
            icon: <FaUsers />,
            path: "/admin/users"
        },

        {
            name: "Authentication Logs",
            icon: <FaLock />,
            path: "/admin/logs"
        },

        {
            name: "File Management",
            icon: <FaFolder />,
            path: "/admin/files"
        },

        {
            name: "File Sharing Control",
            icon: <FaShareAlt />,
            path: "/admin/sharing"
        },

        {
            name: "Storage Monitoring",
            icon: <FaHdd />,
            path: "/admin/storage"
        },

        {
            name: "Reports",
            icon: <FaChartBar />,
            path: "/admin/reports"
        },

        {
            name: "Settings",
            icon: <FaCog />,
            path: "/admin/settings"
        }

    ];

    return (

        <div className="sidebar">

            <div className="logo">
                Cloud Box
            </div>

            <ul className="menu">

                {menuItems.map((item, index) => (

                    <Link
                        key={index}
                        to={item.path}
                        style={{
                            textDecoration: "none",
                            color: "white"
                        }}
                    >

                        <li
                            className={
                                location.pathname === item.path
                                    ? "active"
                                    : ""
                            }
                        >

                            {item.icon}

                            {item.name}

                        </li>

                    </Link>

                ))}

            </ul>

            <button className="create-btn">

                <FaPlus />

                Create New

            </button>

        </div>

    );

}

export default AdminSidebar;