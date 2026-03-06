import * as React from 'react';
import { cn } from '../utils';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    hint?: string;
    leftIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, hint, leftIcon, id, ...props }, ref) => {
        const generatedId = React.useId();
        const inputId = id || generatedId;

        return (
            <div className="w-full">
                <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-gray-900">
                    {label}
                </label>
                <div className="relative">
                    {leftIcon && (
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            {leftIcon}
                        </div>
                    )}
                    <input
                        id={inputId}
                        ref={ref}
                        className={cn(
                            'flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 min-h-[44px]',
                            leftIcon ? 'pl-10' : '',
                            error
                                ? 'border-[#ef4444] focus-visible:ring-[3px] focus-visible:ring-[#ef4444]/15'
                                : 'border-gray-300 focus-visible:border-[#0F4C81] focus-visible:ring-[3px] focus-visible:ring-[#0F4C81]/15',
                            className
                        )}
                        aria-invalid={!!error}
                        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
                        {...props}
                    />
                </div>
                {hint && !error && (
                    <p id={`${inputId}-hint`} className="mt-1 text-xs text-gray-500">
                        {hint}
                    </p>
                )}
                {error && (
                    <p id={`${inputId}-error`} className="mt-1 text-xs text-[#ef4444]" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);
Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label: string;
    error?: string;
    hint?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ className, label, error, hint, id, ...props }, ref) => {
        const generatedId = React.useId();
        const textareaId = id || generatedId;

        return (
            <div className="w-full">
                <label htmlFor={textareaId} className="mb-2 block text-sm font-medium text-gray-900">
                    {label}
                </label>
                <textarea
                    id={textareaId}
                    ref={ref}
                    className={cn(
                        'flex min-h-[80px] w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 transition-colors placeholder:text-gray-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                        error
                            ? 'border-[#ef4444] focus-visible:ring-[3px] focus-visible:ring-[#ef4444]/15'
                            : 'border-gray-300 focus-visible:border-[#0F4C81] focus-visible:ring-[3px] focus-visible:ring-[#0F4C81]/15',
                        className
                    )}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${textareaId}-error` : hint ? `${textareaId}-hint` : undefined}
                    {...props}
                />
                {hint && !error && (
                    <p id={`${textareaId}-hint`} className="mt-1 text-xs text-gray-500">
                        {hint}
                    </p>
                )}
                {error && (
                    <p id={`${textareaId}-error`} className="mt-1 text-xs text-[#ef4444]" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);
Textarea.displayName = 'Textarea';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label: string;
    error?: string;
    hint?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, hint, id, children, ...props }, ref) => {
        const generatedId = React.useId();
        const selectId = id || generatedId;

        return (
            <div className="w-full">
                <label htmlFor={selectId} className="mb-2 block text-sm font-medium text-gray-900">
                    {label}
                </label>
                <select
                    id={selectId}
                    ref={ref}
                    className={cn(
                        'flex h-10 w-full rounded-md border bg-white px-3 py-2 text-sm text-gray-900 transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 min-h-[44px]',
                        error
                            ? 'border-[#ef4444] focus-visible:ring-[3px] focus-visible:ring-[#ef4444]/15'
                            : 'border-gray-300 focus-visible:border-[#0F4C81] focus-visible:ring-[3px] focus-visible:ring-[#0F4C81]/15',
                        className
                    )}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
                    {...props}
                >
                    {children}
                </select>
                {hint && !error && (
                    <p id={`${selectId}-hint`} className="mt-1 text-xs text-gray-500">
                        {hint}
                    </p>
                )}
                {error && (
                    <p id={`${selectId}-error`} className="mt-1 text-xs text-[#ef4444]" role="alert">
                        {error}
                    </p>
                )}
            </div>
        );
    }
);
Select.displayName = 'Select';
