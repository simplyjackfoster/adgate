import * as React from "react";
import { cn } from "../lib/utils";

export interface TextareaProps
    extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, helperText, id, ...props }, ref) => {
        const defaultId = React.useId();
        const textareaId = id || defaultId;

        return (
            <div className="w-full">
                {label && (
                    <label
                        htmlFor={textareaId}
                        className="mb-1 block text-sm font-medium text-gray-700"
                    >
                        {label}
                    </label>
                )}
                <textarea
                    id={textareaId}
                    className={cn(
                        "flex min-h-[80px] w-full rounded-[var(--radius-md)] border bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
                        error
                            ? "border-error focus-visible:ring-[3px] focus-visible:ring-error/20 focus-visible:border-error"
                            : "border-gray-300 focus-visible:ring-[3px] focus-visible:ring-brand-blue/15 focus-visible:border-brand-blue",
                        className
                    )}
                    ref={ref}
                    aria-invalid={!!error}
                    aria-describedby={
                        error ? `${textareaId}-error` : helperText ? `${textareaId}-helper` : undefined
                    }
                    {...props}
                />
                {error && (
                    <p className="mt-1 text-xs text-error" id={`${textareaId}-error`} role="alert">
                        {error}
                    </p>
                )}
                {!error && helperText && (
                    <p className="mt-1 text-xs text-gray-500" id={`${textareaId}-helper`}>
                        {helperText}
                    </p>
                )}
            </div>
        );
    }
);
Textarea.displayName = "Textarea";

export { Textarea };
