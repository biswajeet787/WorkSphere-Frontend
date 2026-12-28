import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Sidebar from "./Sidebar";

const DashboardLayout = () => {

    const { auth } = useSelector((state) => state);

    // Protect dashboard routes
    if (!auth.isAuth) {
        return <Navigate to="/signin" replace />;
    }

    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 min-w-0 flex flex-col">

                {/* Main page content changes here */}
                <main className="flex-1 overflow-y-auto p-6">

                    <Outlet />

                </main>

            </div>

        </div>
    );
};

export default DashboardLayout;