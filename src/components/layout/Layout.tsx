// src/components/layout/Layout.tsx
import React from 'react';

// Placeholder components - we will create these next
import Navbar from './Navbar';
import SidebarMenu from './SidebarMenu';

interface LayoutProps {
    children: React.ReactNode;
}

/**
 * Main application layout component.
 * Based on PRD sections 7.1, 8.1, and FR-7.1.
 * Uses Daisy UI's drawer component for a responsive, mobile-first navigation structure.
 */
const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="drawer lg:drawer-open bg-base-200 min-h-screen">
            <input id="sidebar-drawer" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content flex flex-col">
                {/* Navbar - This will contain the menu toggle for mobile */}
                <Navbar />

                {/* Main Page Content */}
                <main className="flex-1 p-4 lg:p-6">
                    {children}
                </main>
            </div>
            <div className="drawer-side">
                <label htmlFor="sidebar-drawer" aria-label="close sidebar" className="drawer-overlay"></label>
                {/* Sidebar Menu Content */}
                <SidebarMenu />
            </div>
        </div>
    );
};

export default Layout;