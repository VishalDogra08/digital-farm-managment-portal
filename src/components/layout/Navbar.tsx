// src/components/layout/Navbar.tsx
import React from 'react';

/**
 * Application Navbar component.
 * Contains the drawer toggle for mobile view and the application title.
 * Based on PRD Section 8.2 (Key Screens), which implies a top navigation area.
 */
const Navbar: React.FC = () => {
    return (
        <nav className="navbar bg-base-100 shadow-md">
            <div className="navbar-start">
                {/* Drawer toggle button for mobile/tablet */}
                <label htmlFor="sidebar-drawer" className="btn btn-square btn-ghost lg:hidden">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        className="inline-block h-5 w-5 stroke-current"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                    </svg>
                </label>
                <h1 className="text-xl font-bold px-4">Digital Farm Portal</h1>
            </div>
            <div className="navbar-center">
                {/* Can be used for page titles on larger screens */}
            </div>
            <div className="navbar-end">
                {/* Placeholder for User Profile/Logout button */}
                <button className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                            />
                        </svg>
                        <span className="badge badge-xs badge-primary indicator-item"></span>
                    </div>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;