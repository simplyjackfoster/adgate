import * as React from 'react';

export const ErrorState = ({ message }: { message: string }) => {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-6 bg-gray-50 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600 mb-4">
                <svg fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-8 h-8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h1>
            <p className="text-gray-500">{message}</p>
        </div>
    );
};
