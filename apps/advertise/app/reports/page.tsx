"use client";

import * as React from "react";
import { Card, CardContent, Button, Select, DataTable } from "@adgate/ui";
import { Download, Calendar, Filter } from "lucide-react";

const reportsData = [
    { id: 1, date: "2026-06-15", campaign: "Summer Promo", impressions: 520, clicks: 24, ctr: "4.6%", spend: "$4.05", cpm: "$7.78" },
    { id: 2, date: "2026-06-15", campaign: "Local Lunch", impressions: 410, clicks: 15, ctr: "3.6%", spend: "$2.95", cpm: "$7.20" },
    { id: 3, date: "2026-06-14", campaign: "Summer Promo", impressions: 490, clicks: 21, ctr: "4.2%", spend: "$3.82", cpm: "$7.80" },
    { id: 4, date: "2026-06-14", campaign: "Local Lunch", impressions: 380, clicks: 12, ctr: "3.1%", spend: "$2.75", cpm: "$7.23" },
    { id: 5, date: "2026-06-13", campaign: "Summer Promo", impressions: 550, clicks: 30, ctr: "5.4%", spend: "$4.29", cpm: "$7.80" },
    { id: 6, date: "2026-06-13", campaign: "Local Lunch", impressions: 450, clicks: 20, ctr: "4.4%", spend: "$3.24", cpm: "$7.20" },
    { id: 7, date: "2026-06-12", campaign: "Summer Promo", impressions: 600, clicks: 32, ctr: "5.3%", spend: "$4.68", cpm: "$7.80" },
];

export default function ReportsPage() {
    const columns = [
        { header: "Date", key: "date", cell: (item: any) => <span className="text-gray-500 font-mono text-xs">{item.date}</span>, sortable: true },
        { header: "Campaign", key: "campaign", cell: (item: any) => <span className="font-medium text-gray-900">{item.campaign}</span>, sortable: true },
        { header: "Impressions", key: "impressions", cell: (item: any) => <span className="text-gray-900">{item.impressions}</span>, sortable: true },
        { header: "Interactions (Clicks)", key: "clicks", cell: (item: any) => <span className="text-gray-900">{item.clicks}</span>, sortable: true },
        { header: "CTR", key: "ctr", cell: (item: any) => <span className="text-brand-blue font-medium">{item.ctr}</span>, sortable: true },
        { header: "Spend", key: "spend", cell: (item: any) => <span className="text-gray-900 font-medium">{item.spend}</span>, sortable: true },
        { header: "CPM", key: "cpm", cell: (item: any) => <span className="text-gray-500 text-sm">{item.cpm}</span>, sortable: true },
    ];

    const handleExportCSV = () => {
        // In a real app, convert data to CSV string and download blob
        alert("Exporting CSV...");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Reports</h1>
                    <p className="text-sm text-gray-500">Detailed metric breakdowns for all your campaigns.</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Button variant="secondary" onClick={handleExportCSV}>
                        <Download className="mr-2 h-4 w-4" />
                        Export to CSV
                    </Button>
                </div>
            </div>

            <Card>
                <div className="border-b border-gray-200 bg-gray-50/50 p-4 rounded-t-[var(--radius-lg)] flex flex-wrap gap-4 items-center">
                    <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-md px-3 py-1.5 shadow-sm text-sm text-gray-700">
                        <Calendar className="h-4 w-4 text-gray-400" />
                        <span>Jun 01, 2026 - Jun 15, 2026</span>
                    </div>
                    <div className="w-[200px]">
                        <Select
                            options={[
                                { label: "All Campaigns", value: "all" },
                                { label: "Summer Promo", value: "summer" },
                                { label: "Local Lunch", value: "lunch" },
                            ]}
                        />
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-500">
                        <Filter className="mr-2 h-4 w-4" />
                        More Filters
                    </Button>
                </div>
                <CardContent className="p-0">
                    <DataTable
                        data={reportsData}
                        columns={columns}
                        pagination={{ currentPage: 1, totalPages: 5, onPageChange: () => { } }}
                        sortState={{ columnKey: "date", direction: "desc", onSort: () => { } }}
                    />
                </CardContent>
            </Card>

            <p className="text-xs text-center text-gray-400">
                Data is refreshed hourly. Last sync: Today at 08:00 AM AST.
            </p>
        </div>
    );
}
