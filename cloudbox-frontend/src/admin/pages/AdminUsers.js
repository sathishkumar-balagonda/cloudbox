import React, { useState } from "react";

import AdminSidebar from "../components/AdminSidebar";
import AdminHeader from "../components/AdminHeader";

import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import "../../user/styles/dashboard.css";

import {
    FaTrash,
    FaUserPlus
} from "react-icons/fa";

function AdminUsers() {

    const [searchTerm, setSearchTerm] = useState("");

    const [currentPage, setCurrentPage] = useState(1);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [userToDelete, setUserToDelete] = useState(null);

    const usersPerPage = 5;

    const [users, setUsers] = useState([

        { id: 1, name: "John Doe", email: "john@example.com", role: "User", status: "Active" },
        { id: 2, name: "Alice Smith", email: "alice@example.com", role: "Admin", status: "Active" },
        { id: 3, name: "Robert Brown", email: "robert@example.com", role: "User", status: "Inactive" },
        { id: 4, name: "Emily Davis", email: "emily@example.com", role: "User", status: "Pending" },
        { id: 5, name: "Michael Johnson", email: "michael@example.com", role: "User", status: "Active" },
        { id: 6, name: "Sophia Wilson", email: "sophia@example.com", role: "User", status: "Active" },
        { id: 7, name: "David Lee", email: "david@example.com", role: "User", status: "Inactive" },
        { id: 8, name: "Olivia Taylor", email: "olivia@example.com", role: "User", status: "Pending" }

    ]);

    const filteredUsers = users.filter((user) =>

        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||

        user.email.toLowerCase().includes(searchTerm.toLowerCase())

    );

    const indexOfLastUser = currentPage * usersPerPage;

    const indexOfFirstUser = indexOfLastUser - usersPerPage;

    const currentUsers =
        filteredUsers.slice(
            indexOfFirstUser,
            indexOfLastUser
        );

    const totalPages =
        Math.ceil(
            filteredUsers.length /
            usersPerPage
        );

    const handleDeleteClick = (user) => {

        setUserToDelete(user);

        setShowDeleteModal(true);

    };

    const confirmDelete = () => {

        const updatedUsers =
            users.filter(
                (u) => u.id !== userToDelete.id
            );

        setUsers(updatedUsers);

        setShowDeleteModal(false);

    };

    return (

        <div className="dashboard">

            <AdminSidebar />

            <div className="main">

                <AdminHeader />

                <div className="page-header">

                    <h2 className="page-title">

                        User Management

                    </h2>

                    <button className="add-user-btn">

                        <FaUserPlus />

                        Add User

                    </button>

                </div>

                <div style={{ marginBottom: "20px" }}>

                    <input
                        type="text"
                        placeholder="Search users..."
                        className="search-bar"
                        value={searchTerm}
                        onChange={(e) =>
                            setSearchTerm(e.target.value)
                        }
                    />

                </div>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {currentUsers.map((user) => (

                            <tr key={user.id}>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>{user.role}</td>

                                <td>

                                        <span
                                            className={
                                                user.status === "Active"
                                                    ? "status-badge status-success"
                                                    : user.status === "Pending"
                                                        ? "status-badge status-warning"
                                                        : "status-badge status-danger"
                                            }
                                        >

                                            {user.status}

                                        </span>

                                </td>

                                <td>

                                    <FaTrash
                                        className="action-icon delete"
                                        onClick={() =>
                                            handleDeleteClick(user)
                                        }
                                    />

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

                <div
                    style={{
                        marginTop: "20px",
                        display: "flex",
                        gap: "10px"
                    }}
                >

                    {[...Array(totalPages)].map((_, index) => (

                        <button
                            key={index}
                            onClick={() =>
                                setCurrentPage(index + 1)
                            }
                            style={{
                                padding: "8px 14px",
                                borderRadius: "6px",
                                border: "1px solid #ddd",
                                background:
                                    currentPage === index + 1
                                        ? "#4CAF50"
                                        : "white",
                                color:
                                    currentPage === index + 1
                                        ? "white"
                                        : "black",
                                cursor: "pointer"
                            }}
                        >

                            {index + 1}

                        </button>

                    ))}

                </div>

                {showDeleteModal && (

                    <DeleteConfirmationModal
                        message={
                            "Are you sure you want to delete this user?"
                        }
                        onConfirm={confirmDelete}
                        onCancel={() =>
                            setShowDeleteModal(false)
                        }
                    />

                )}

            </div>

        </div>

    );

}

export default AdminUsers;