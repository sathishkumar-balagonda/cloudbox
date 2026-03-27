import React, { useContext } from "react";

import { Navigate } from "react-router-dom";

import { AuthContext } from "./context/AuthContext";

function ProtectedRoute({
                            children,
                            role
                        }) {

    const { user } =
        useContext(AuthContext);

    /* NOT LOGGED IN */

    if (!user)
        return <Navigate to="/login" />;

    /* WRONG ROLE */

    if (role && user.role !== role)
        return <Navigate to="/dashboard" />;

    /* ALLOWED */

    return children;

}

export default ProtectedRoute;