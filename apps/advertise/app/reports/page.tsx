"use client";

import * as React from "react";
import { Card, CardContent, Button, Select, DataTable } from "@adgate/ui";
import { Download, Calendar, Filter } from "lucide-react";
import { getReport, type ReportRow } from "@adgate/api-client";

export default function ReportsPage() {
    const [reportsData, setReportsData] = React.useState<ReportRow[]>([]);
    const [isLoading, setIsLoading] = React.useState<boolean>(true);

    const from = "2026-06-01";
    const to = "2026-06-15";

    React.useEffect(() => {
        getReport({ from, to, format: 'json' })
            .then(res => setReportsData(res as ReportRow[]))
            .catch(console.error)
            .finally(() => setIsLoading(false));
    }, []);

    const columns = [
        { header: "Date", key: "date", cell: (item: any) => <span className="text-gray-500 font-mono text-xs">{item.date}</span>, sortable: true },
        { header: "Campaign", key: "campaignName", cell: (item: any) => <span className="font-medium text-gray-900">{item.campaignName}</span>, sortable: true },
        { header: "Impressions", key: "impressions", cell: (item: any) => <span className="text-gray-900">{item.impressions}</span>, sortable: true },
        { header: "Completed", key: "completedImpressions", cell: (item: any) => <span className="text-gray-900">{item.completedImpressions}</span>, sortable: true },
        { header: "Completion Rate", key: "completionRatePct", cell: (item: any) => <span className="text-brand-blue font-medium">{item.completionRatePct}%</span>, sortable: true },
        { header: "Spend", key: "spendFormatted", cell: (item: any) => <span className="text-gray-900 font-medium">{item.spendFormatted}</span>, sortable: true },
    ];

    const handleExportCSV = async () => {
        try {
            const blob = await getReport({ from, to, format: 'csv' }) as Blob;
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `adgate-report-${from}-${to}.csv`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (err) {
            console.error("Export failed", err);
        }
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
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>

            <p className="text-xs text-center text-gray-400">
                Data is refreshed hourly. Last sync: Today at 08:00 AM AST.
            </p>
        </div>
    );
}
