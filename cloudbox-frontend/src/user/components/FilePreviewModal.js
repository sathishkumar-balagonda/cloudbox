import React from "react";

import "../styles/dashboard.css";

function FilePreviewModal({ file, onClose }) {

    if (!file) return null;

    return (

        <div className="modal-overlay">

            <div className="modal">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✖
                </button>

                <h3>

                    {file.name}

                </h3>

                {/* IMAGE PREVIEW */}

                {file.type === "Image" && (

                    <img
                        src="https://via.placeholder.com/400"
                        alt="preview"
                        className="preview-image"
                    />

                )}

                {/* DOCUMENT PREVIEW */}

                {file.type !== "Image" && (

                    <p>

                        Preview not available.

                        Click download to view file.

                    </p>

                )}

            </div>

        </div>

    );

}

export default FilePreviewModal;