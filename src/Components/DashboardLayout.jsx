import React, { useEffect } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import { myAccountDetails } from "../Redux/authSlice/authSlice";

const DashboardLayout = () => {

    const dispatch=useDispatch();

    const {user} = useSelector((state) => state.auth);
    const token=localStorage.getItem("token")
    
    console.log(user);
    
    useEffect(()=>{
      dispatch(myAccountDetails(token))
    },[])

    // Protect dashboard routes
    if (!token) {
        return <Navigate to="/"/>;
    }

    return (
        <div className="flex h-screen overflow-hidden bg-[#f8f9fb] ">

            {token && <>
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 min-w-0 flex flex-col">
            <Navbar/>

                {/* Main page content changes here */}
                <main className="flex-1 overflow-y-auto p-6">

                    <Outlet />

                </main>

            </div>

            </>}

        </div>
    );
};

export default DashboardLayout;