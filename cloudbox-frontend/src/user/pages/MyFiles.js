import React, { useContext, useState } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

import {
    FaFileAlt,
    FaDownload,
    FaTrash
} from "react-icons/fa";

import { SearchContext } from "../../context/SearchContext";

import FilePreviewModal from "../components/FilePreviewModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

import "../styles/dashboard.css";

function MyFiles() {

    const { searchText } = useContext(SearchContext);

    const [files, setFiles] = useState([
        { name: "Report.pdf", type: "PDF", size: "2.3 MB", date: "Today" },
        { name: "Image.png", type: "Image", size: "1.1 MB", date: "Yesterday" },
        { name: "Notes.docx", type: "Document", size: "900 KB", date: "2 days ago" }
    ]);

    const [selectedItem, setSelectedItem] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const handleDelete = () => {

        const updated =
            files.filter((_, i) => i !== itemToDelete);

        setFiles(updated);

        setShowDeleteModal(false);

    };

    const filteredFiles =
        files.filter((file) =>
            file.name
                .toLowerCase()
                .includes(searchText)
        );

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    My Files
                </h2>

                <div className="table-container">

                    <table>

                        <thead>

                        <tr>

                            <th>Name</th>
                            <th>Type</th>
                            <th>Size</th>
                            <th>Date</th>
                            <th>Actions</th>

                        </tr>

                        </thead>

                        <tbody>

                        {filteredFiles.map((file, index) => (

                            <tr key={index}>

                                <td
                                    style={{
                                        cursor: "pointer",
                                        color: "#4CAF50"
                                    }}
                                    onClick={() =>
                                        setSelectedItem(file)
                                    }
                                >

                                    <FaFileAlt
                                        className="file-icon"
                                    />

                                    {file.name}

                                </td>

                                <td>
                                    {file.type}
                                </td>

                                <td>
                                    {file.size}
                                </td>

                                <td>
                                    {file.date}
                                </td>

                                <td>

                                    <FaDownload
                                        className="action-icon"
                                    />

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

export default MyFiles;