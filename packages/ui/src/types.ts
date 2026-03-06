import { ReactNode } from 'react';

export interface NavItem {
    label: string;
    href: string;
    icon: ReactNode;
    badge?: number;
}

export interface Column<T = any> {
    key: keyof T | string;
    header: string;
    render?: (row: T) => ReactNode;
    sortable?: boolean;
    width?: string;
}
