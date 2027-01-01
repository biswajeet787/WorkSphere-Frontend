// import React from 'react'
// import {Routes,Route} from "react-router-dom"
// import Signup from '../Pages/Signup'
// import Login from '../Pages/Login'
// import Analytics from '../Pages/Dashboard'
// import LandingPage from '../Pages/LandingPage'
// import Project from '../Pages/Project'
// import Tasks from '../Pages/Tasks'
// import Members from '../Pages/Members'

// const AllRoutes = () => {
//   return (
//     <Routes>
//         <Route path='/' element={<LandingPage/>}/>
//         <Route path='/dashboard' element={<Analytics/>}/>
//         <Route path='/signup' element={<Signup/>}/>
//         <Route path='/signin' element={<Login/>}/>
//         <Route path='/projects' element={<Project/>}/>
//         <Route path='/tasks' element={<Tasks/>}/>
//         <Route path='/members' element={<Members/>}/>
//         <Route path='*' element={"page not found"}/>
//     </Routes>
//   )
// }

// export default AllRoutes



import React from "react";
import { Routes, Route } from "react-router-dom";

import Signup from "../Pages/Signup";
import Login from "../Pages/Login";
import Dashboard from "../Pages/Dashboard";
import LandingPage from "../Pages/LandingPage";
import Project from "../Pages/Project";
import Tasks from "../Pages/Tasks";
import Members from "../Pages/Members";
import DashboardLayout from "../Components/DashboardLayout";
import PrivateRoute from "./PrivateRoute";

const AllRoutes = () => {

    return (
        <Routes>

            {/* Public Routes */}
            <Route path="/" element={<PrivateRoute><LandingPage /></PrivateRoute>} />

            <Route path="/signup" element={<Signup />} />

            <Route path="/signin" element={<Login />} />

            {/* Protected Dashboard Layout */}
            <Route path="/dashboard" element={<DashboardLayout/>}>

                {/* Default Dashboard */}
                <Route index element={<Dashboard />} />

                {/* Sidebar Pages */}
                <Route path="projects" element={<Project />} />

                <Route path="tasks" element={<Tasks />} />

                <Route path="members" element={<Members />} />

            </Route>

            <Route path="*" element={<div>Page Not Found</div>} />

        </Routes>
    );
};

export default AllRoutes;
