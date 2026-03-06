import * as React from 'react';
import { cn } from '../utils';

export interface ToastProps {
    id: string;
    variant?: 'success' | 'warning' | 'error' | 'info';
    message: string;
    onClose: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ id, variant = 'info', message, onClose }) => {
    React.useEffect(() => {
        const timer = setTimeout(() => onClose(id), 4000);
        return () => clearTimeout(timer);
    }, [id, onClose]);

    const icons = {
        success: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
        ),
        error: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
        ),
        warning: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
        ),
        info: (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
    };

    return (
        <div
            className={cn(
                'relative overflow-hidden pointer-events-auto w-full max-w-sm rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 mb-3 flex items-start p-4 bg-white transform transition-all',
                {
                    'border-l-4 border-emerald-500': variant === 'success',
                    'border-l-4 border-red-500': variant === 'error',
                    'border-l-4 border-amber-500': variant === 'warning',
                    'border-l-4 border-blue-500': variant === 'info',
                }
            )}
            role="alert"
        >
            <div className="flex w-full items-start">
                <div
                    className={cn('flex-shrink-0', {
                        'text-emerald-500': variant === 'success',
                        'text-red-500': variant === 'error',
                        'text-amber-500': variant === 'warning',
                        'text-blue-500': variant === 'info',
                    })}
                >
                    {icons[variant]}
                </div>
                <div className="ml-3 w-0 flex-1 pt-0.5">
                    <p className="text-sm font-medium text-gray-900">{message}</p>
                </div>
                <div className="ml-4 flex flex-shrink-0">
                    <button
                        type="button"
                        className="inline-flex rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] focus:ring-offset-2 min-h-[44px] min-w-[44px] justify-center items-center"
                        onClick={() => onClose(id)}
                    >
                        <span className="sr-only">Close</span>
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                        </svg>
                    </button>
                </div>
            </div>
            <div
                className={cn("absolute bottom-0 left-0 h-1 bg-current transition-all duration-[4000ms] ease-linear w-0")}
                style={{ width: "100%", animation: "progress 4s linear forwards" }}
            />
            <style>{`
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
        </div>
    );
};

export interface ToastState {
    id: string;
    variant: 'success' | 'warning' | 'error' | 'info';
    message: string;
}

export const ToastContext = React.createContext<{
    toasts: ToastState[];
    addToast: (toast: Omit<ToastState, 'id'>) => void;
    removeToast: (id: string) => void;
} | null>(null);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = React.useState<ToastState[]>([]);

    const addToast = React.useCallback((toast: Omit<ToastState, 'id'>) => {
        setToasts((prev) => {
            const newToasts = [...prev, { ...toast, id: Date.now().toString() }];
            return newToasts.slice(-3); // Keep only the latest 3
        });
    }, []);

    const removeToast = React.useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
            {children}
            <div
                aria-live="assertive"
                className="pointer-events-none fixed inset-0 flex flex-col px-4 py-6 z-[1400] md:items-end sm:p-6"
            >
                <div className="flex w-full flex-col items-center space-y-4 sm:items-end">
                    {toasts.map((toast) => (
                        <Toast key={toast.id} {...toast} onClose={removeToast} />
                    ))}
                </div>
            </div>
        </ToastContext.Provider>
    );
};
