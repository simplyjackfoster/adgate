import * as React from 'react';
import { cn } from '../utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'text' | 'card' | 'circle';
    width?: string;
    height?: string;
    lines?: number;
}

export const Skeleton: React.FC<SkeletonProps> = ({
    className,
    variant = 'text',
    width,
    height,
    lines = 1,
    ...props
}) => {
    const BaseSkeleton = ({ className: innerClass, style }: { className?: string; style?: React.CSSProperties }) => (
        <div
            aria-busy="true"
            className={cn(
                'bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%] animate-shimmer',
                innerClass
            )}
            style={style}
            {...props}
        />
    );

    if (variant === 'circle') {
        return <BaseSkeleton className={cn('rounded-full', className)} style={{ width, height: height || width }} />;
    }

    if (variant === 'card') {
        return <BaseSkeleton className={cn('rounded-lg w-full min-h-[100px]', className)} style={{ width, height }} />;
    }

    return (
        <div className={cn("space-y-2", className)} style={{ width }}>
            {Array.from({ length: lines }).map((_, i) => (
                <BaseSkeleton
                    key={i}
                    className="h-4 rounded-md w-full max-w-[100%]"
                    style={{ height, width: i > 0 && i === lines - 1 && lines > 1 ? '80%' : width || '100%' }}
                />
            ))}
            <style>{`
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
      `}</style>
        </div>
    );
};
