import React, { useState } from "react";
import "../styles/userManagement.css";

function UserManagement() {

    const [search, setSearch] = useState("");

    /* Dummy users — later from database */

    const users = [
        {
            id: 1,
            name: "John Doe",
            email: "john@gmail.com",
            phone: "9876543210",
            age: 25
        },
        {
            id: 2,
            name: "Alice Smith",
            email: "alice@gmail.com",
            phone: "9123456780",
            age: 28
        },
        {
            id: 3,
            name: "Rahul Kumar",
            email: "rahul@gmail.com",
            phone: "9988776655",
            age: 30
        }
    ];

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(
            search.toLowerCase()
        )
    );

    const deleteUser = (id) => {
        alert("Delete user ID: " + id);
    };

    return (
        <div className="dashboard">

            {/* SIDEBAR */}

            <div className="sidebar">

                <div className="logo">
                    ☁ CloudBox Admin
                </div>

                <ul className="menu">

                    <li>
                        Dashboard
                    </li>

                    <li className="active">
                        Users
                    </li>

                    <li>
                        Files
                    </li>

                    <li>
                        Storage
                    </li>

                    <li>
                        Reports
                    </li>

                    <li>
                        Settings
                    </li>

                </ul>

            </div>

            {/* MAIN */}

            <div className="main">

                {/* HEADER */}

                <div className="header">

                    <h2>
                        User Management
                    </h2>

                    <input
                        type="text"
                        placeholder="Search users..."
                        className="search"
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />

                </div>

                {/* USER TABLE */}

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Age</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {filteredUsers.map((user) => (

                            <tr key={user.id}>

                                <td>
                                    {user.id}
                                </td>

                                <td>
                                    {user.name}
                                </td>

                                <td>
                                    {user.email}
                                </td>

                                <td>
                                    {user.phone}
                                </td>

                                <td>
                                    {user.age}
                                </td>

                                <td>

                                    <button
                                        className="delete-btn"
                                        onClick={() =>
                                            deleteUser(user.id)
                                        }
                                    >
                                        Delete
                                    </button>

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

export default UserManagement;