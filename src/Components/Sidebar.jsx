import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {useDispatch} from "react-redux"
import {
    LayoutDashboard,
    Folder,
    ClipboardList,
    Users,
    PanelLeftClose,
    PanelLeftOpen,
    XIcon
} from "lucide-react";
import { logout } from "../Redux/authSlice/authSlice";

const Sidebar = () => {

    const [collapsed, setCollapsed] = useState(false);
    const dispatch=useDispatch();
    const navigate=useNavigate()
     
    const handleLogout=()=>{
     dispatch(logout())
     navigate('/')
    }

    const menuItems = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Projects",
            path: "/dashboard/projects",
            icon: Folder
        },
        {
            name: "Tasks",
            path: "/dashboard/tasks",
            icon: ClipboardList
        },
        {
            name: "Members",
            path: "/dashboard/members",
            icon: Users
        }
    ];

    return (
        <aside className={`h-screen bg-[#101431] text-white flex flex-col transition-all duration-300
            ${collapsed ? "w-[75px]" : "w-[250px]"}`}>

            {/* Logo */}
            <div className="p-5 flex items-center justify-between text-xl font-bold border-b border-white/10">
            {/* <div className="flex items-center justify-between"> */}
               <button onClick={()=>setCollapsed(false)}>{collapsed ? "W" : "WorkSphere"}</button> 
                {!collapsed && <XIcon onClick={()=>setCollapsed(true)}/>}
                {/* </div> */}
            </div>

            {/* Navigation */}
            <nav className=" p-3 space-y-3">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/dashboard"}
                            title={collapsed ? item.name : ""}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 rounded-lg transition
                                ${collapsed ? "justify-center" : ""}
                                ${isActive
                                    ? "bg-purple-600 text-white"
                                    : "text-gray-300 hover:bg-white/10"
                                }`
                            }
                        >
                            <Icon size={21} />

                            {!collapsed && (
                                <span>{item.name}</span>
                            )}
                        </NavLink>
                    );
                })}

            </nav>

            {/* Collapse Button */}
            {!collapsed && <div className="flex items-center justify-center p-3"><button
                onClick={handleLogout}
                className="p-4 w-full rounded-lg hover:bg-white/10"
            >
                Logout
            </button></div>}

        </aside>
    );
};

export default Sidebar;