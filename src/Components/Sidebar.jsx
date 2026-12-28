import React, { useState } from "react";
import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Folder,
    ClipboardList,
    Users,
    PanelLeftClose,
    PanelLeftOpen
} from "lucide-react";

const Sidebar = () => {

    const [collapsed, setCollapsed] = useState(false);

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
            <div className="p-5 text-xl font-bold border-b border-white/10">
                {collapsed ? "W" : "WorkSphere"}
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-3 space-y-2">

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
            <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-4 flex items-center gap-3 hover:bg-white/10"
            >
                {collapsed
                    ? <PanelLeftOpen />
                    : <PanelLeftClose />
                }

                {!collapsed && "Collapse Sidebar"}
            </button>

        </aside>
    );
};

export default Sidebar;