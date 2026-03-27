import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

import { FaCloudUploadAlt } from "react-icons/fa";

function UploadFile() {

    const [fileName, setFileName] = useState("");

    const handleFileChange = (event) => {

        const files = event.target.files;

        if (files.length > 0) {

            setFileName(files.length + " file(s) selected");

        }

    };

    return (

        <div className="dashboard">

            <Sidebar />

            <div className="main">

                <Header />

                <h2 className="page-title">
                    Upload File
                </h2>

                <div className="upload-container">

                    <FaCloudUploadAlt className="upload-icon" />

                    <h3>
                        Drag & Drop your file here
                    </h3>

                    <p>
                        or click below to browse files
                    </p>

                    <input
                        type="file"
                        multiple
                        accept="*"
                        onChange={handleFileChange}
                    />

                    {fileName && (

                        <div className="file-preview">

                            Selected File:

                            <strong>
                                {fileName}
                            </strong>

                        </div>

                    )}

                    <button className="upload-btn">

                        Upload File

                    </button>

                </div>

            </div>

        </div>

    );

}

export default UploadFile;