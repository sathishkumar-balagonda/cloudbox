import React, { useContext } from "react";

import {
    FaBell,
    FaSignOutAlt
} from "react-icons/fa";

import {
    useNavigate
} from "react-router-dom";

import {
    AuthContext
} from "../../context/AuthContext";

import "../../user/styles/dashboard.css";

function AdminHeader() {

    /* ACCESS LOGOUT FUNCTION */

    const { logout } =
        useContext(AuthContext);

    /* NAVIGATION */

    const navigate =
        useNavigate();

    /* LOGOUT HANDLER */

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    const { user } = useContext(AuthContext);

    return (

        <div className="header">

            <input
                type="text"
                placeholder="Search users, files..."
                className="search-bar"
            />

            <div className="header-right">

                <FaBell className="icon" />

                <div className="profile">

                    <img
                        src="https://i.pravatar.cc/40"
                        alt="admin"
                        className="profile-img"
                    />

                    <span>
                        {user?.name || "Admin"}
                    </span>

                </div>

                <button
                    className="logout-header-btn"
                    onClick={handleLogout}
                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </div>

    );

}

export default AdminHeader;