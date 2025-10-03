// src/components/layout/SidebarMenu.tsx
import React from 'react';

/**
 * Sidebar navigation menu.
 * Fulfills the need for a main navigation area as shown in various dashboard mockups (PRD 8.2).
 */
const SidebarMenu: React.FC = () => {
    return (
        <ul className="menu p-4 w-80 min-h-full bg-base-100 text-base-content">
            <li className="menu-title">
                <span>Menu</span>
            </li>
            <li>
                <a>Dashboard</a>
            </li>
            <li>
                <a>Livestock</a>
            </li>
            <li>
                <a>AMU Records</a>
            </li>
            <li>
                <a>Compliance</a>
            </li>
            <li className="mt-auto">
                <a>Settings</a>
            </li>
            <li>
                <a>Logout</a>
            </li>
        </ul>
    );
};

export default SidebarMenu;