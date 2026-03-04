"use client";

import * as React from "react";
import { cn } from "../lib/utils";

export interface ToastProps {
    id: string;
    variant?: "success" | "error" | "warning" | "info";
    title?: string;
    message: string;
    onClose: (id: string) => void;
    duration?: number;
}

const variantStyles = {
    success: "bg-success text-white",
    error: "bg-error text-white",
    warning: "bg-warning text-white",
    info: "bg-info text-white",
};

export function Toast({
    id,
    variant = "info",
    title,
    message,
    onClose,
    duration = 4000,
}: ToastProps) {
    React.useEffect(() => {
        if (duration !== Infinity) {
            const timer = setTimeout(() => {
                onClose(id);
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [duration, id, onClose]);

    return (
        <div
            className={cn(
                "pointer-events-auto flex w-full max-w-sm flex-col rounded-lg shadow-lg ring-1 ring-black ring-opacity-5",
                "transform transition-all duration-300 ease-in-out z-[var(--z-toast)] overflow-hidden",
                variantStyles[variant]
            )}
            role="status"
            aria-live="polite"
        >
            <div className="p-4">
                <div className="flex items-start">
                    <div className="ml-3 w-0 flex-1 pt-0.5">
                        {title && <p className="text-sm font-medium">{title}</p>}
                        <p className="mt-1 text-sm opacity-90">{message}</p>
                    </div>
                    <div className="ml-4 flex shrink-0">
                        <button
                            className="inline-flex rounded-md bg-transparent text-white opacity-50 hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
                            onClick={() => onClose(id)}
                        >
                            <span className="sr-only">Close</span>
                            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
            {duration !== Infinity && (
                <div
                    className="h-1 bg-white/30 animate-shrink"
                    style={{ animationDuration: `${duration}ms` }}
                />
            )}
        </div>
    );
}
