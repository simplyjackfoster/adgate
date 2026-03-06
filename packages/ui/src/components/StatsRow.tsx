import * as React from 'react';
import { StatCard, StatCardProps } from './Card';

export interface StatsRowProps {
    stats: StatCardProps[];
}

export const StatsRow: React.FC<StatsRowProps> = ({ stats }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 md:gap-6">
            {stats.map((stat, i) => (
                <StatCard key={i} {...stat} />
            ))}
        </div>
    );
};
