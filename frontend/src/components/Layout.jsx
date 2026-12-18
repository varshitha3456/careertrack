import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, BriefcaseBusiness } from "lucide-react";

import Sidebar from "./Sidebar.jsx";

const Layout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="app-layout">

            <Sidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <main className="main-content">

                <header className="mobile-header">
                    <button
                        className="icon-button"
                        aria-label="Open menu"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={25} />
                    </button>

                    <BriefcaseBusiness size={23} />
                    <strong>CareerTrack</strong>
                </header>

                <div className="page-content">
                    <Outlet />
                </div>

            </main>

        </div>
    );
};

export default Layout;