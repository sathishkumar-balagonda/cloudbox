import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { FaFileAlt, FaTrash } from "react-icons/fa";

import FilePreviewModal from "../components/FilePreviewModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import "../styles/dashboard.css";

function SharedByMe() {

    const [items, setItems] = useState([
        { name: "Budget.xlsx", sharedTo: "Manager" },
        { name: "Plan.docx", sharedTo: "Team" }
    ]);

    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleDelete = () => {

        setItems(
            items.filter((_, i) => i !== itemToDelete)
        );

        setShowDeleteModal(false);

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    Shared By Me
                </h2>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>File</th>
                            <th>Shared To</th>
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
                                    {item.sharedTo}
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

export default SharedByMe;