import { NavLink, useNavigate } from "react-router-dom";

import {
    BriefcaseBusiness,
    LayoutDashboard,
    ClipboardList,
    UserRound,
    LogOut,
    X
} from "lucide-react";

import toast from "react-hot-toast";
import { useAuth } from "../context/useAuth.js";

const Sidebar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();

            toast.success("Logged out successfully");
            navigate("/login");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Logout failed"
            );
        }
    };

    const links = [
        {
            name: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            name: "Applications",
            path: "/applications",
            icon: ClipboardList
        },
        {
            name: "My Profile & Skills",
            path: "/profile",
            icon: UserRound
        }
    ];

    return (
        <>
            {isOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={onClose}
                />
            )}

            <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>

                <div className="sidebar-brand">
                    <BriefcaseBusiness size={28} />

                    <div>
                        <h2>CareerTrack</h2>
                        <span>Your career journey</span>
                    </div>

                    <button
                        className="mobile-close"
                        onClick={onClose}
                        aria-label="Close menu"
                    >
                        <X size={22} />
                    </button>
                </div>

                <div className="sidebar-label">
                    WORKSPACE
                </div>

                <nav className="sidebar-nav">
                    {links.map(({ name, path, icon: Icon }) => (
                        <NavLink
                            key={path}
                            to={path}
                            onClick={onClose}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? "active" : ""}`
                            }
                        >
                            <Icon size={20} />
                            <span>{name}</span>
                        </NavLink>
                    ))}
                </nav>

                <div className="sidebar-bottom">

                    <div className="sidebar-user">
                        <div className="avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div className="user-details">
                            <strong>{user?.name}</strong>
                            <span>{user?.email}</span>
                        </div>
                    </div>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        Logout
                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;