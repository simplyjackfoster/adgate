"use client";

import * as React from "react";
import { ChevronDown, ChevronUp, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "../lib/utils";
import { Skeleton } from "./Skeleton";

export interface Column<T> {
    key: string;
    header: string;
    cell: (item: T) => React.ReactNode;
    sortable?: boolean;
}

export interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    isLoading?: boolean;
    emptyMessage?: React.ReactNode;
    pagination?: {
        currentPage: number;
        totalPages: number;
        onPageChange: (page: number) => void;
    };
    sortState?: {
        columnKey: string | null;
        direction: "asc" | "desc";
        onSort: (columnKey: string) => void;
    };
}

export function DataTable<T extends { id: string | number }>({
    data,
    columns,
    isLoading = false,
    emptyMessage = "No data available",
    pagination,
    sortState,
}: DataTableProps<T>) {
    if (isLoading) {
        return (
            <div className="w-full space-y-3">
                {/* Header Skeleton */}
                <div className="hidden rounded-t-lg bg-gray-50 p-4 sm:flex gap-4">
                    {columns.map((col) => (
                        <Skeleton key={`header-${col.key}`} className="h-4 flex-1" />
                    ))}
                </div>
                {/* Rows Skeletons */}
                {Array.from({ length: 5 }).map((_, i) => (
                    <div
                        key={i}
                        className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:rounded-none sm:border-0 sm:border-b sm:p-4"
                    >
                        {columns.map((col) => (
                            <Skeleton key={`cell-${i}-${col.key}`} className="h-4 w-1/2 sm:flex-1" />
                        ))}
                    </div>
                ))}
            </div>
        );
    }

    if (!data.length) {
        return (
            <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-dashed border-gray-300 bg-gray-50 p-12 text-center">
                <div className="text-gray-500">{emptyMessage}</div>
            </div>
        );
    }

    return (
        <div className="w-full">
            {/* Desktop Table */}
            <div className="hidden overflow-hidden rounded-[var(--radius-lg)] border border-gray-200 shadow-xs sm:block">
                <table className="w-full text-left text-sm text-gray-700">
                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                        <tr>
                            {columns.map((col) => {
                                const isSorted = sortState?.columnKey === col.key;
                                return (
                                    <th
                                        key={col.key}
                                        scope="col"
                                        className={cn(
                                            "px-6 py-3",
                                            col.sortable && "cursor-pointer select-none hover:bg-gray-100"
                                        )}
                                        onClick={() => col.sortable && sortState?.onSort(col.key)}
                                    >
                                        <div className="flex items-center gap-1">
                                            {col.header}
                                            {col.sortable && (
                                                <span className="flex flex-col text-[10px] leading-none text-gray-400">
                                                    <ChevronUp
                                                        className={cn(
                                                            "h-3 w-3 -mb-1",
                                                            isSorted && sortState.direction === "asc"
                                                                ? "text-brand-blue"
                                                                : ""
                                                        )}
                                                    />
                                                    <ChevronDown
                                                        className={cn(
                                                            "h-3 w-3",
                                                            isSorted && sortState.direction === "desc"
                                                                ? "text-brand-blue"
                                                                : ""
                                                        )}
                                                    />
                                                </span>
                                            )}
                                        </div>
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => (
                            <tr
                                key={item.id}
                                className="border-b bg-white transition-colors hover:bg-gray-50 last:border-0"
                            >
                                {columns.map((col) => (
                                    <td key={col.key} className="px-6 py-4">
                                        {col.cell(item)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="space-y-4 sm:hidden">
                {data.map((item) => (
                    <div
                        key={item.id}
                        className="rounded-[var(--radius-lg)] border border-gray-200 bg-white p-4 shadow-xs"
                    >
                        {columns.map((col) => (
                            <div
                                key={col.key}
                                className="flex items-center justify-between py-2 border-b last:border-0 last:pb-0"
                            >
                                <span className="text-xs font-medium uppercase text-gray-500">
                                    {col.header}
                                </span>
                                <span className="text-sm text-gray-900 text-right">
                                    {col.cell(item)}
                                </span>
                            </div>
                        ))}
                    </div>
                ))}
            </div>

            {/* Pagination */}
            {pagination && pagination.totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between px-2 sm:px-0">
                    <span className="text-sm text-gray-700">
                        Page <span className="font-semibold">{pagination.currentPage}</span> of{" "}
                        <span className="font-semibold">{pagination.totalPages}</span>
                    </span>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => pagination.onPageChange(Math.max(1, pagination.currentPage - 1))}
                            disabled={pagination.currentPage === 1}
                            className="inline-flex h-8 items-center justify-center rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1"
                        >
                            <ChevronLeft className="mr-1 h-4 w-4" />
                            Prev
                        </button>
                        <button
                            onClick={() =>
                                pagination.onPageChange(
                                    Math.min(pagination.totalPages, pagination.currentPage + 1)
                                )
                            }
                            disabled={pagination.currentPage === pagination.totalPages}
                            className="inline-flex h-8 items-center justify-center rounded-md border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-1"
                        >
                            Next
                            <ChevronRight className="ml-1 h-4 w-4" />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
