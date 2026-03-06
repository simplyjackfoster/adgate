import * as React from 'react';
import { Button } from './Button';

export interface EmptyStateProps {
    icon: React.ReactNode;
    heading: string;
    subtext: string;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, heading, subtext, action }) => {
    return (
        <div className="text-center py-12 px-4 shadow-xs rounded-lg border border-gray-100 bg-white">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-[#0F4C81]">
                {icon}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-gray-900">{heading}</h3>
            <p className="mt-2 text-sm text-gray-500 max-w-sm mx-auto">{subtext}</p>
            {action && (
                <div className="mt-6">
                    <Button variant="primary" onClick={action.onClick}>
                        {action.label}
                    </Button>
                </div>
            )}
        </div>
    );
};
