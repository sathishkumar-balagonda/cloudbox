import React, {
    useState,
    useRef,
    useEffect,
    useContext
} from "react";

import {
    useNavigate
} from "react-router-dom";

import {
    SearchContext
} from "../../context/SearchContext";

import {
    AuthContext
} from "../../context/AuthContext";

import {
    FaBell,
    FaSignOutAlt
} from "react-icons/fa";

import "../styles/dashboard.css";

function Header() {

    const [showNotifications, setShowNotifications] =
        useState(false);

    const notificationRef =
        useRef();

    const navigate =
        useNavigate();

    const { setSearchText } =
        useContext(SearchContext);

    const { logout, user } =
        useContext(AuthContext);

    const toggleNotifications = () => {

        setShowNotifications(
            !showNotifications
        );

    };

    const handleLogout = () => {

        logout();

        navigate("/login");

    };

    useEffect(() => {

        const handleClickOutside = (
            event
        ) => {

            if (
                notificationRef.current &&
                !notificationRef.current.contains(
                    event.target
                )
            ) {

                setShowNotifications(false);

            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);

    return (

        <div className="header">

            <input
                type="text"
                placeholder="Search files..."
                className="search-bar"
                onChange={(e) =>
                    setSearchText(
                        e.target.value.toLowerCase()
                    )
                }
            />

            <div className="header-right">

                <div
                    className="notification-container"
                    ref={notificationRef}
                    onClick={toggleNotifications}
                >

                    <FaBell className="icon" />

                    <span className="notification-badge">
                        3
                    </span>

                    {showNotifications && (

                        <div className="notification-dropdown">

                            <h4>
                                Notifications
                            </h4>

                            <ul className="notification-list">

                                <li className="unread">
                                    File uploaded successfully
                                </li>

                                <li className="unread">
                                    New file shared with you
                                </li>

                                <li>
                                    Storage almost full
                                </li>

                            </ul>

                        </div>

                    )}

                </div>

                {/* PROFILE */}

                <div className="profile">

                    <span>

                        {user?.name || "User"}

                    </span>

                    <img
                        src="https://i.pravatar.cc/40"
                        alt="profile"
                        className="profile-img"
                    />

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

export default Header;