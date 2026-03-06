import { useContext } from 'react';
import { ToastContext } from '../components/Toast';

export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }

    const { addToast } = context;

    return {
        toast: {
            success: (message: string) => addToast({ message, variant: 'success' }),
            error: (message: string) => addToast({ message, variant: 'error' }),
            warning: (message: string) => addToast({ message, variant: 'warning' }),
            info: (message: string) => addToast({ message, variant: 'info' }),
        },
    };
}
