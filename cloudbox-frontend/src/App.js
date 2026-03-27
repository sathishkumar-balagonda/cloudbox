import React from "react";

import {
    BrowserRouter as Router,
    Routes,
    Route
} from "react-router-dom";

import { SearchProvider } from "./context/SearchContext";

import AuthProvider from "./context/AuthContext";

import ProtectedRoute from "./ProtectedRoute";

/* PUBLIC */

import HomePage from "./public/pages/HomePage";

/* AUTH */

import LoginPage from "./auth/pages/LoginPage";
import RegisterPage from "./auth/pages/RegisterPage";
import ForgotPasswordPage from "./auth/pages/ForgotPasswordPage";

/* USER */

import UserDashboard from "./user/pages/UserDashboard";
import MyFiles from "./user/pages/MyFiles";
import MyFolders from "./user/pages/MyFolders";
import SharedWithMe from "./user/pages/SharedWithMe";
import SharedByMe from "./user/pages/SharedByMe";
import Collaboration from "./user/pages/Collaboration";
import UploadFile from "./user/pages/UploadFile";
import ActivityHistory from "./user/pages/ActivityHistory";
import Settings from "./user/pages/Settings";

/* ADMIN */

import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminUsers from "./admin/pages/AdminUsers";
import AdminLogs from "./admin/pages/AdminLogs";
import AdminFiles from "./admin/pages/AdminFiles";
import AdminStorage from "./admin/pages/AdminStorage";
import AdminReports from "./admin/pages/AdminReports";
import AdminSettings from "./admin/pages/AdminSettings";
import AdminSharing from "./admin/pages/AdminSharing";

function App() {

    return (

        <AuthProvider>

            <SearchProvider>

                <Router>

                    <Routes>

                        {/* PUBLIC */}

                        <Route
                            path="/"
                            element={<HomePage />}
                        />

                        {/* AUTH */}

                        <Route
                            path="/login"
                            element={<LoginPage />}
                        />

                        <Route
                            path="/register"
                            element={<RegisterPage />}
                        />

                        <Route
                            path="/forgot-password"
                            element={<ForgotPasswordPage />}
                        />

                        {/* USER ROUTES (PROTECTED) */}

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute role="user">
                                    <UserDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/my-files"
                            element={
                                <ProtectedRoute role="user">
                                    <MyFiles />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/upload"
                            element={
                                <ProtectedRoute role="user">
                                    <UploadFile />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/activity"
                            element={
                                <ProtectedRoute role="user">
                                    <ActivityHistory />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/shared-with-me"
                            element={
                                <ProtectedRoute role="user">
                                    <SharedWithMe />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/shared-by-me"
                            element={
                                <ProtectedRoute role="user">
                                    <SharedByMe />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/collaboration"
                            element={
                                <ProtectedRoute role="user">
                                    <Collaboration />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/folders"
                            element={
                                <ProtectedRoute role="user">
                                    <MyFolders />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/settings"
                            element={
                                <ProtectedRoute role="user">
                                    <Settings />
                                </ProtectedRoute>
                            }
                        />

                        {/* ADMIN ROUTES (PROTECTED) */}

                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/users"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminUsers />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/logs"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminLogs />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/files"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminFiles />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/storage"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminStorage />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/reports"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminReports />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/settings"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminSettings />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/admin/sharing"
                            element={
                                <ProtectedRoute role="admin">
                                    <AdminSharing />
                                </ProtectedRoute>
                            }
                        />

                    </Routes>

                </Router>

            </SearchProvider>

        </AuthProvider>

    );

}

export default App;