import * as React from "react";
import { cn } from "../lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    options: { label: string; value: string | number }[];
}

const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, helperText, id, options, ...props }, ref) => {
        const defaultId = React.useId();
        const selectId = id || defaultId;

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={selectId}
                        className="mb-1 block text-sm font-medium text-gray-700"
                    >
                        {label}
                    </label>
                )}
                <div className="relative">
                    <select
                        id={selectId}
                        className={cn(
                            "flex h-10 w-full appearance-none rounded-[var(--radius-md)] border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                            error
                                ? "border-error focus-visible:ring-[3px] focus-visible:ring-error/20 focus-visible:border-error"
                                : "border-gray-300 focus-visible:ring-[3px] focus-visible:ring-brand-blue/15 focus-visible:border-brand-blue",
                            className
                        )}
                        ref={ref}
                        aria-invalid={!!error}
                        aria-describedby={
                            error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined
                        }
                        {...props}
                    >
                        {options.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    {/* Custom Chevron Icon since we used appearance-none */}
                    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
                {error && (
                    <p className="mt-1 text-xs text-error" id={`${selectId}-error`} role="alert">
                        {error}
                    </p>
                )}
                {!error && helperText && (
                    <p className="mt-1 text-xs text-gray-500" id={`${selectId}-helper`}>
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);
Select.displayName = "Select";

export { Select };
