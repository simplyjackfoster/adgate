import * as React from 'react';
import { cn } from '../utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral';
    size?: 'sm' | 'md';
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
    ({ className, variant = 'neutral', size = 'sm', children, ...props }, ref) => {
        return (
            <span
                ref={ref}
                className={cn(
                    'inline-flex items-center justify-center font-medium rounded-full',
                    {
                        'px-2 py-0.5 text-xs': size === 'sm',
                        'px-2.5 py-1 text-sm': size === 'md',
                    },
                    {
                        'bg-emerald-100 text-emerald-800': variant === 'success',
                        'bg-amber-100 text-amber-800': variant === 'warning',
                        'bg-red-100 text-red-800': variant === 'error',
                        'bg-blue-100 text-blue-800': variant === 'info',
                        'bg-gray-100 text-gray-700': variant === 'neutral',
                    },
                    className
                )}
                {...props}
            >
                {children}
            </span>
        );
    }
);
Badge.displayName = 'Badge';
