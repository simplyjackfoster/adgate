import * as React from "react";
import { cn } from "../lib/utils";

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, label, error, helperText, id, ...props }, ref) => {
        const defaultId = React.useId();
        const inputId = id || defaultId;

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={inputId}
                        className="mb-1 block text-sm font-medium text-gray-700"
                    >
                        {label}
                    </label>
                )}
                <input
                    id={inputId}
                    type={type}
                    className={cn(
                        "flex h-10 w-full rounded-[var(--radius-md)] border bg-white px-3 py-2 text-sm text-gray-900 file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                        error
                            ? "border-error focus-visible:ring-[3px] focus-visible:ring-error/20 focus-visible:border-error"
                            : "border-gray-300 focus-visible:ring-[3px] focus-visible:ring-brand-blue/15 focus-visible:border-brand-blue",
                        className
                    )}
                    ref={ref}
                    aria-invalid={!!error}
                    aria-describedby={
                        error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined
                    }
                    {...props}
                />
                {error && (
                    <p className="mt-1 text-xs text-error" id={`${inputId}-error`} role="alert">
                        {error}
                    </p>
                )}
                {!error && helperText && (
                    <p className="mt-1 text-xs text-gray-500" id={`${inputId}-helper`}>
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);
Input.displayName = "Input";

export { Input };
