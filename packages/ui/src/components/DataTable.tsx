import * as React from 'react';
import { cn } from '../utils';
import { Skeleton } from './Skeleton';
import { Column } from '../types';

export interface DataTableProps<T> {
    columns: Column<T>[];
    data: T[];
    isLoading?: boolean;
    emptyState?: React.ReactNode;
    pageSize?: number;
}

export function DataTable<T>({ columns, data, isLoading, emptyState, pageSize = 10 }: DataTableProps<T>) {
    const [currentPage, setCurrentPage] = React.useState(1);
    const [sortConfig, setSortConfig] = React.useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

    const handleSort = (key: string) => {
        setSortConfig((prev) => {
            if (prev && prev.key === key) {
                return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
            }
            return { key, direction: 'asc' };
        });
    };

    const sortedData = React.useMemo(() => {
        if (!sortConfig) return data;
        return [...data].sort((a, b) => {
            const aVal = (a as any)[sortConfig.key];
            const bVal = (b as any)[sortConfig.key];
            if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });
    }, [data, sortConfig]);

    const totalPages = Math.ceil(sortedData.length / pageSize);
    const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const renderSortIcon = (key: string) => {
        if (!sortConfig || sortConfig.key !== key) return null;
        return sortConfig.direction === 'asc' ? ' ↑' : ' ↓';
    };

    if (isLoading) {
        return (
            <div className="w-full border border-gray-200 rounded-lg overflow-hidden bg-white">
                <div className="divide-y divide-gray-200">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="flex p-4">
                            {columns.map((col, j) => (
                                <div key={j} className="flex-1 px-2">
                                    <Skeleton variant="text" width="60%" height="20px" />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    if (data.length === 0) {
        return <div className="p-8 text-center">{emptyState || 'No data found'}</div>;
    }

    return (
        <div className="w-full border border-gray-200 rounded-lg bg-white overflow-hidden shadow-sm">
            <div className="overflow-x-auto hidden md:block">
                <table className="w-full text-left text-sm text-gray-500">
                    <thead className="bg-gray-50 text-xs font-medium text-gray-700 uppercase leading-normal border-b border-gray-200">
                        <tr>
                            {columns.map((col) => (
                                <th
                                    key={String(col.key)}
                                    className={cn('px-6 py-3', col.sortable && 'cursor-pointer hover:bg-gray-100')}
                                    onClick={() => col.sortable && handleSort(String(col.key))}
                                    style={{ width: col.width }}
                                >
                                    <div className="flex items-center">
                                        {col.header}
                                        {col.sortable && <span className="ml-1 text-gray-400">{renderSortIcon(String(col.key))}</span>}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 text-gray-900">
                        {paginatedData.map((row, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors bg-white">
                                {columns.map((col) => (
                                    <td key={String(col.key)} className="px-6 py-4 whitespace-nowrap">
                                        {col.render ? col.render(row) : (row as any)[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="md:hidden divide-y divide-gray-200">
                {paginatedData.map((row, i) => (
                    <div key={i} className="p-4 space-y-3 bg-white">
                        {columns.map((col) => (
                            <div key={String(col.key)} className="flex items-center justify-between text-sm">
                                <span className="font-medium text-gray-500">{col.header}</span>
                                <span className="text-gray-900">
                                    {col.render ? col.render(row) : (row as any)[col.key]}
                                </span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
                <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                    <div>
                        <p className="text-sm text-gray-700">
                            Showing <span className="font-medium">{(currentPage - 1) * pageSize + 1}</span> to{' '}
                            <span className="font-medium">{Math.min(currentPage * pageSize, sortedData.length)}</span> of{' '}
                            <span className="font-medium">{sortedData.length}</span> results
                        </p>
                    </div>
                    <div>
                        <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                            <button
                                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="relative inline-flex items-center rounded-l-md min-h-[44px] px-3 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50"
                            >
                                <span className="sr-only">Previous</span>
                                <span>←</span>
                            </button>
                            <button
                                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="relative inline-flex items-center rounded-r-md min-h-[44px] px-3 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50"
                            >
                                <span className="sr-only">Next</span>
                                <span>→</span>
                            </button>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    );
}
