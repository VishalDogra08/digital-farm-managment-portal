// src/components/dashboard/SummaryCard.tsx
import React from 'react';

interface SummaryCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    colorClass: string;
}

/**
 * Reusable summary card for the dashboard.
 * Fulfills PRD Section 8.2.1 requirement for summary statistics.
 */
const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, icon, colorClass }) => {
    return (
        <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
                <div className="flex items-center justify-between">
                    <div>
                        <div className={`stat-figure ${colorClass}`}>{icon}</div>
                        <div className="stat-title">{title}</div>
                        <div className="stat-value">{value}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SummaryCard;