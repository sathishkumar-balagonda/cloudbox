import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

import {
    FaImage,
    FaVideo,
    FaFileAlt,
    FaFolder
} from "react-icons/fa";

/* MODALS */

import FilePreviewModal from "../components/FilePreviewModal";
import DeleteConfirmationModal from "../components/DeleteConfirmationModal";

function UserDashboard() {

    /* FILTER TABS */

    const [activeTab, setActiveTab] = useState("all");

    /* 3 DOTS MENU */

    const [openMenuIndex, setOpenMenuIndex] = useState(null);

    /* MODAL STATES */

    const [selectedItem, setSelectedItem] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [itemToDelete, setItemToDelete] = useState(null);

    /* FILE DATA */

    const [files, setFiles] = useState([

        {
            name: "Stock_Image.jpg",
            type: "image",
            date: "21 June, 2020",
            size: "3.1 Mb",
            starred: false,
            img: "https://picsum.photos/50"
        },

        {
            name: "0526_Image.jpg",
            type: "image",
            date: "21 June, 2020",
            size: "146 kb",
            starred: true,
            img: "https://picsum.photos/51"
        },

        {
            name: "Report.pdf",
            type: "doc",
            date: "20 June, 2020",
            size: "2 Mb",
            starred: false,
            img: "https://picsum.photos/52"
        },

        {
            name: "Backup.zip",
            type: "archive",
            date: "19 June, 2020",
            size: "5 Mb",
            starred: false,
            img: "https://picsum.photos/53"
        },

        {
            name: "Video.mp4",
            type: "video",
            date: "18 June, 2020",
            size: "15 Mb",
            starred: false,
            img: "https://picsum.photos/54"
        }

    ]);

    /* FILTER LOGIC */

    const filteredFiles = files.filter((file) => {

        if (activeTab === "all")
            return true;

        if (activeTab === "starred")
            return file.starred;

        return file.type === activeTab;

    });

    /* DELETE FUNCTION */

    const handleDelete = () => {

        const updated =
            files.filter(
                (_, i) => i !== itemToDelete
            );

        setFiles(updated);

        setShowDeleteModal(false);

    };

    return (

        <div className="dashboard">

            {/* SIDEBAR */}

            <Sidebar />

            {/* MAIN */}

            <div className="main">

                <Header />

                {/* OVERVIEW CARDS */}

                <div className="overview-cards">

                    <div className="card">
                        <h3>Total Files</h3>
                        <p>128</p>
                    </div>

                    <div className="card">
                        <h3>Storage Used</h3>
                        <p>41 GB</p>
                    </div>

                    <div className="card">
                        <h3>Recent Files</h3>
                        <p>12</p>
                    </div>

                    <div className="card">
                        <h3>Notifications</h3>
                        <p>3 New</p>
                    </div>

                </div>

                {/* CONTENT */}

                <div className="content-layout">

                    {/* LEFT */}

                    <div className="left-content">

                        {/* FOLDERS */}

                        <div className="row-header">

                            <h2>Folders</h2>

                            <span className="view-all">
                                View All
                            </span>

                        </div>

                        <div className="folders">

                            <div className="folder">
                                <img src="https://picsum.photos/300/200" />
                                <h4>Figma</h4>
                                <p>Opened Today</p>
                            </div>

                            <div className="folder">
                                <img src="https://picsum.photos/301/200" />
                                <h4>Inspiration</h4>
                                <p>Opened Today</p>
                            </div>

                            <div className="folder">
                                <img src="https://picsum.photos/302/200" />
                                <h4>Family Photos</h4>
                                <p>Opened Last Week</p>
                            </div>

                        </div>

                        {/* SHARED */}

                        <div className="row-header">

                            <h2>Shared With Me</h2>

                            <span className="view-all">
                                View All
                            </span>

                        </div>

                        <div className="shared">

                            <div className="shared-card pink">
                                <h4>Icons Pack</h4>
                                <p>4 files</p>
                            </div>

                            <div className="shared-card purple">
                                <h4>Textures</h4>
                                <p>256 files</p>
                            </div>

                            <div className="shared-card gray">
                                <h4>Templates</h4>
                                <p>46 files</p>
                            </div>

                        </div>

                        {/* UPLOADED */}

                        <div className="row-header">

                            <h2>
                                Recently Uploaded Files
                            </h2>

                        </div>

                        {/* TABS */}

                        <div className="tabs">

                            <span
                                className={
                                    activeTab === "all"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("all")
                                }
                            >
                                All Files
                            </span>

                            <span
                                className={
                                    activeTab === "starred"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("starred")
                                }
                            >
                                Starred
                            </span>

                            <span
                                className={
                                    activeTab === "image"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("image")
                                }
                            >
                                Images
                            </span>

                            <span
                                className={
                                    activeTab === "doc"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("doc")
                                }
                            >
                                Docs
                            </span>

                            <span
                                className={
                                    activeTab === "archive"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("archive")
                                }
                            >
                                Archives
                            </span>

                            <span
                                className={
                                    activeTab === "video"
                                        ? "active"
                                        : ""
                                }
                                onClick={() =>
                                    setActiveTab("video")
                                }
                            >
                                Videos
                            </span>

                        </div>

                        {/* FILE LIST */}

                        <div className="file-list">

                            {filteredFiles.map((file, index) => (

                                <div
                                    key={index}
                                    className="file-row"
                                >

                                    <div className="file-name">

                                        <img src={file.img} />

                                        {file.name}

                                    </div>

                                    <span>
                                        {file.date}
                                    </span>

                                    <span>
                                        {file.size}
                                    </span>

                                    <div className="menu-container">

                                        <span
                                            className="three-dots"
                                            onClick={() =>
                                                setOpenMenuIndex(
                                                    openMenuIndex === index
                                                        ? null
                                                        : index
                                                )
                                            }
                                        >
                                            •••
                                        </span>

                                        {openMenuIndex === index && (

                                            <div className="dropdown-menu">

                                                <div
                                                    className="menu-item"
                                                    onClick={() =>
                                                        setSelectedItem(file)
                                                    }
                                                >
                                                    View
                                                </div>

                                                <div
                                                    className="menu-item"
                                                    onClick={() =>
                                                        alert(
                                                            "Downloading " +
                                                            file.name
                                                        )
                                                    }
                                                >
                                                    Download
                                                </div>

                                                <div
                                                    className="menu-item delete"
                                                    onClick={() => {

                                                        setItemToDelete(index);

                                                        setShowDeleteModal(true);

                                                    }}
                                                >
                                                    Delete
                                                </div>

                                            </div>

                                        )}

                                    </div>

                                </div>

                            ))}

                        </div>

                    </div>

                    {/* RIGHT PANEL */}

                    <div className="right-panel">

                        <div className="storage">

                            <h3>Storage</h3>

                            <div className="gauge">

                                <div className="gauge-text">

                                    <h2>41 GB</h2>

                                    <p>
                                        of 50 GB used
                                    </p>

                                </div>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaImage className="storage-icon image" />

                                    <span>
                                        Images
                                    </span>

                                </div>

                                <span>
                                    6 GB
                                </span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaVideo className="storage-icon media" />

                                    <span>
                                        Media
                                    </span>

                                </div>

                                <span>
                                    22 GB
                                </span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaFileAlt className="storage-icon document" />

                                    <span>
                                        Documents
                                    </span>

                                </div>

                                <span>
                                    8 GB
                                </span>

                            </div>

                            <div className="storage-item">

                                <div className="storage-left">

                                    <FaFolder className="storage-icon other" />

                                    <span>
                                        Other Files
                                    </span>

                                </div>

                                <span>
                                    5 GB
                                </span>

                            </div>

                            <div className="upgrade">

                                <h4>
                                    Get more space
                                </h4>

                                <p>
                                    More than 500 GB
                                </p>

                                <button>
                                    Upgrade Storage
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

                {/* MODALS */}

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

export default UserDashboard;