import * as React from 'react';

export const ProgressBar = ({ progress }: { progress: number }) => {
    return (
        <div className="w-full bg-gray-300 h-1 mt-1 rounded-full overflow-hidden">
            <div
                className="bg-white h-full transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
}
