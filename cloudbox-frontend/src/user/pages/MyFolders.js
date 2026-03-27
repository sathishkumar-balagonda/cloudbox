import React, { useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import { FaFolder, FaTrash } from "react-icons/fa";

import FilePreviewModal from "../components/FilePreviewModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import "../styles/dashboard.css";

function MyFolders() {

    const [folders, setFolders] = useState([
        { name: "Project Files", files: 12 },
        { name: "Personal", files: 8 },
        { name: "Documents", files: 25 }
    ]);

    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleDelete = () => {

        setFolders(
            folders.filter((_, i) => i !== itemToDelete)
        );

        setShowDeleteModal(false);

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    My Folders
                </h2>

                <div className="folders-grid">

                    {folders.map((folder, index) => (

                        <div
                            key={index}
                            className="folder-card"
                        >

                            <FaFolder
                                className="folder-icon"
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                    setSelectedItem(folder)
                                }
                            />

                            <h4
                                style={{ cursor: "pointer" }}
                                onClick={() =>
                                    setSelectedItem(folder)
                                }
                            >

                                {folder.name}

                            </h4>

                            <p>
                                {folder.files} Files
                            </p>

                            <FaTrash
                                className="delete-folder"
                                onClick={() => {

                                    setItemToDelete(index);

                                    setShowDeleteModal(true);

                                }}
                            />

                        </div>

                    ))}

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

export default MyFolders;