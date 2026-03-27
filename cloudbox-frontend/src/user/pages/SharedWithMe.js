import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { FaFileAlt, FaTrash } from "react-icons/fa";

import FilePreviewModal from "../components/FilePreviewModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import "../styles/dashboard.css";

function SharedWithMe() {

    const [items, setItems] = useState([
        { name: "Project_Report.pdf", owner: "Admin" },
        { name: "Design_File.png", owner: "John" }
    ]);

    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleDelete = () => {

        const updated =
            items.filter((_, i) => i !== itemToDelete);

        setItems(updated);

        setShowDeleteModal(false);

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    Shared With Me
                </h2>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>File</th>
                            <th>Owner</th>
                            <th>Action</th>

                        </tr>

                        </thead>

                        <tbody>

                        {items.map((item, index) => (

                            <tr key={index}>

                                <td
                                    style={{
                                        cursor: "pointer",
                                        color: "#4CAF50"
                                    }}
                                    onClick={() =>
                                        setSelectedItem(item)
                                    }
                                >

                                    <FaFileAlt />

                                    {item.name}

                                </td>

                                <td>
                                    {item.owner}
                                </td>

                                <td>

                                    <FaTrash
                                        className="action-icon delete"
                                        onClick={() => {

                                            setItemToDelete(index);

                                            setShowDeleteModal(true);

                                        }}
                                    />

                                </td>

                            </tr>

                        ))}

                        </tbody>

                    </table>

                </div>

                <FilePreviewModal
                    file={selectedItem}
                    onClose={() =>
                        setSelectedItem(null)
                    }
                />

                {showDeleteModal && (

                    <DeleteConfirmationModal
                        onConfirm={handleDelete}
                        onCancel={() =>
                            setShowDeleteModal(false)
                        }
                    />

                )}

            </div>

        </div>

    );

}

export default SharedWithMe;