// src/pages/Dashboard.tsx
import React from 'react';
import SummaryCard from '../components/dashboard/SummaryCard';

// Placeholder Icons (we can replace with a library like react-icons later)
const LivestockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
const HealthIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>;
const TaskIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>;


/**
 * Farmer Dashboard component.
 * Based on PRD Section 8.2.1. This is the main landing page for farmers.
 */
const Dashboard: React.FC = () => {
    // Mock data - will be replaced with API calls
    const summaryData = {
        totalLivestock: 152,
        healthyPercentage: 98,
        pendingTasks: 3,
    };

    const recentActivities = [
        { id: 1, text: 'AMU logged for Cattle #C-102', time: '2 hours ago' },
        { id: 2, text: 'Health check completed for Goat #G-45', time: '5 hours ago' },
        { id: 3, text: 'Withdrawal period ended for Pig #P-88', time: '1 day ago' },
    ];

    return (
        <div className="space-y-6">
            {/* Section: Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <SummaryCard
                    title="Total Livestock"
                    value={summaryData.totalLivestock.toString()}
                    icon={<LivestockIcon />}
                    colorClass="text-primary"
                />
                <SummaryCard
                    title="Healthy Status"
                    value={`${summaryData.healthyPercentage}%`}
                    icon={<HealthIcon />}
                    colorClass="text-success"
                />
                <SummaryCard
                    title="Pending Tasks"
                    value={summaryData.pendingTasks.toString()}
                    icon={<TaskIcon />}
                    colorClass="text-warning"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Section: Quick Actions */}
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title">Quick Actions</h2>
                            <div className="card-actions justify-start mt-2">
                                <button className="btn btn-primary">Log AMU</button>
                                <button className="btn btn-secondary">Record Health Check</button>
                                <button className="btn btn-accent">Add New Animal</button>
                            </div>
                        </div>
                    </div>

                    {/* Section: Recent Activity Feed */}
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title">Recent Activity</h2>
                            <ul className="list-none space-y-2 mt-2">
                                {recentActivities.map(activity => (
                                    <li key={activity.id} className="border-l-4 border-base-300 pl-4">
                                        <p className="font-medium">{activity.text}</p>
                                        <p className="text-sm text-base-content/70">{activity.time}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Section: Compliance Status */}
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body flex flex-col items-center justify-center">
                        <h2 className="card-title mb-4">Compliance Status</h2>
                        <div className="radial-progress text-success" style={{ "--value": "95", "--size": "12rem", "--thickness": "1rem" } as React.CSSProperties} role="progressbar">
                            95%
                        </div>
                        <p className="mt-4 text-center">Your farm is 95% compliant with MRL withdrawal periods.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;