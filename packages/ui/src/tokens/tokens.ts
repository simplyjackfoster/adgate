// TypeScript mirror of design-tokens.css — use these in JS/TS code.
// CSS custom properties remain the source of truth for styling.

export const colors = {
    brand: {
        blue: '#0F4C81',
        blueHover: '#0d3f6e',
        blueLight: '#e8f1fb',
        accent: '#E94560',
        accentHover: '#d13a52',
    },
    status: {
        success: '#10b981',
        successBg: '#d1fae5',
        warning: '#f59e0b',
        warningBg: '#fef3c7',
        error: '#ef4444',
        errorBg: '#fee2e2',
        info: '#3b82f6',
        infoBg: '#dbeafe',
    },
    gray: {
        50: '#F9FAFB',
        100: '#F3F4F6',
        200: '#E5E7EB',
        300: '#D1D5DB',
        400: '#9CA3AF',
        500: '#6B7280',
        700: '#374151',
        900: '#111827',
    },
} as const;

export const fontFamily = {
    sans: "'Inter', system-ui, -apple-system, sans-serif",
    mono: "'JetBrains Mono', 'Fira Code', monospace",
} as const;

export const radius = {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
    full: '9999px',
} as const;

export const shadow = {
    xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
    sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
    md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
    lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
    xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
} as const;

export const zIndex = {
    dropdown: 1000,
    sticky: 1100,
    overlay: 1200,
    modal: 1300,
    toast: 1400,
} as const;
