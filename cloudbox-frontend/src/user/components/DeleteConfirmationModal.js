import React from "react";

import "../styles/dashboard.css";

function DeleteConfirmationModal({ onConfirm, onCancel }) {

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h3>

                    Are you sure you want to delete this file?

                </h3>

                <div className="modal-buttons">

                    <button
                        className="confirm-btn"
                        onClick={onConfirm}
                    >
                        Yes, Delete
                    </button>

                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                    >
                        Cancel
                    </button>

                </div>

            </div>

        </div>

    );

}

export default DeleteConfirmationModal;