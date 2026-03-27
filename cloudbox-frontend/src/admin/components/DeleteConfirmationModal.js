import React from "react";

import "../../user/styles/dashboard.css";

function DeleteConfirmationModal({
                                     onConfirm,
                                     onCancel,
                                     message
                                 }) {

    return (

        <div className="modal-overlay">

            <div className="modal">

                <h3>

                    Confirm Delete

                </h3>

                <p style={{ marginTop: "10px" }}>

                    {message || "Are you sure you want to delete this item?"}

                </p>

                <div className="modal-buttons">

                    <button
                        className="cancel-btn"
                        onClick={onCancel}
                    >

                        Cancel

                    </button>

                    <button
                        className="confirm-btn"
                        onClick={onConfirm}
                    >

                        Delete

                    </button>

                </div>

            </div>

        </div>

    );

}

export default DeleteConfirmationModal;