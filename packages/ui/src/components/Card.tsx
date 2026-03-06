import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils';

const cardVariants = cva('rounded-xl border bg-white text-gray-900 shadow-sm transition-shadow', {
    variants: {
        hoverable: {
            true: 'hover:shadow-md transition-shadow duration-200',
        },
        padding: {
            none: '',
            sm: 'p-4',
            md: 'p-6',
            lg: 'p-8',
        },
    },
    defaultVariants: {
        hoverable: false,
        padding: 'none',
    },
});

export interface CardProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof cardVariants> { }

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, hoverable, padding, ...props }, ref) => {
        return (
            <div
                ref={ref}
                className={cn(cardVariants({ hoverable, padding, className }))}
                {...props}
            />
        );
    }
);
Card.displayName = 'Card';

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />
    )
);
CardHeader.displayName = 'CardHeader';

export const CardTitle = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLHeadingElement>>(
    ({ className, ...props }, ref) => (
        <h3 ref={ref} className={cn('text-lg font-semibold leading-none tracking-tight', className)} {...props} />
    )
);
CardTitle.displayName = 'CardTitle';

export const CardDescription = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(
    ({ className, ...props }, ref) => (
        <p ref={ref} className={cn('text-sm text-gray-500', className)} {...props} />
    )
);
CardDescription.displayName = 'CardDescription';

export const CardContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn('p-6 pt-0', className)} {...props} />
    )
);
CardContent.displayName = 'CardContent';

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
    ({ className, ...props }, ref) => (
        <div ref={ref} className={cn('flex items-center p-6 pt-0', className)} {...props} />
    )
);
CardFooter.displayName = 'CardFooter';

export interface StatCardProps {
    label: string;
    value: string | number;
    change?: number; // percentage change
    icon?: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, change, icon }) => {
    return (
        <Card padding="md" className="flex flex-col">
            <div className="flex items-center justify-between pb-2">
                <h3 className="text-sm font-medium text-gray-500">{label}</h3>
                {icon && <div className="text-gray-400">{icon}</div>}
            </div>
            <div className="flex items-baseline gap-2">
                <div className="text-2xl font-bold text-gray-900">{value}</div>
                {change !== undefined && (
                    <span className={cn('text-xs font-medium px-2 py-0.5 rounded-full', change >= 0 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700')}>
                        {change >= 0 ? '+' : ''}{change}%
                    </span>
                )}
            </div>
        </Card>
    );
};
