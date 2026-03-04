"use client";

import * as React from "react";
import { Button, Select, DataTable, Badge } from "@adgate/ui";
import { Plus, MoreHorizontal, Play, Pause, Edit, Copy } from "lucide-react";
import Link from "next/link"; // Changed to normal hrefs or Link for Next.js

const allCampaignsData = [
    { id: 1, name: "Summer Promo", dateRange: "Jul 1 - Jul 31", budget: "$500.00", spent: "$120.00", impressions: 15400, cpm: "$7.79", status: "Active" },
    { id: 2, name: "Local Lunch", dateRange: "Ongoing", budget: "$100/day", spent: "$85.50", impressions: 12000, cpm: "$7.12", status: "Active" },
    { id: 3, name: "Happy Hour", dateRange: "Jun 1 - Jun 30", budget: "$300.00", spent: "$150.00", impressions: 8500, cpm: "$17.64", status: "Paused" },
    { id: 4, name: "Weekend Special", dateRange: "May 1 - May 30", budget: "$200.00", spent: "$40.00", impressions: 6200, cpm: "$6.45", status: "Draft" },
    { id: 5, name: "Dinner Deal", dateRange: "Apr 1 - Apr 30", budget: "$500.00", spent: "$500.00", impressions: 100000, cpm: "$5.00", status: "Ended" },
];

export default function CampaignListPage() {
    const [filter, setFilter] = React.useState("All");

    const filteredData = React.useMemo(() => {
        if (filter === "All") return allCampaignsData;
        return allCampaignsData.filter((c) => c.status === filter);
    }, [filter]);

    const columns = [
        { header: "Campaign Name", key: "name", cell: (item: any) => <span className="font-medium text-gray-900">{item.name}</span> },
        { header: "Start-End Date", key: "dateRange", cell: (item: any) => <span className="text-sm text-gray-500">{item.dateRange}</span> },
        { header: "Budget", key: "budget", cell: (item: any) => <span className="text-gray-900">{item.budget}</span> },
        { header: "Spent", key: "spent", cell: (item: any) => <span className="text-gray-900">{item.spent}</span> },
        { header: "Impressions", key: "impressions", cell: (item: any) => <span className="text-gray-900">{item.impressions.toLocaleString()}</span> },
        { header: "CPM", key: "cpm", cell: (item: any) => <span className="text-gray-500">{item.cpm}</span> },
        {
            header: "Status", key: "status", cell: (item: any) => {
                let variant: any = "neutral";
                if (item.status === "Active") variant = "success";
                if (item.status === "Paused") variant = "warning";
                if (item.status === "Ended") variant = "info";
                return <Badge variant={variant}>{item.status}</Badge>;
            }
        },
        {
            header: "Actions", key: "actions", cell: (item: any) => (
                <div className="flex gap-1 justify-end">
                    {item.status === "Active" && <Button variant="ghost" size="sm" className="px-2 hover:text-warning" title="Pause"><Pause className="h-4 w-4" /></Button>}
                    {item.status === "Paused" && <Button variant="ghost" size="sm" className="px-2 hover:text-success" title="Resume"><Play className="h-4 w-4" /></Button>}
                    <Button variant="ghost" size="sm" className="px-2" title="Edit"><Edit className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="sm" className="px-2" title="Duplicate"><Copy className="h-4 w-4" /></Button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Campaigns</h1>
                    <p className="text-sm text-gray-500">Manage all your local advertising campaigns.</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <Select
                        className="w-[150px]"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        options={[
                            { label: "All Status", value: "All" },
                            { label: "Active", value: "Active" },
                            { label: "Paused", value: "Paused" },
                            { label: "Draft", value: "Draft" },
                            { label: "Ended", value: "Ended" },
                        ]}
                    />
                    {/* using standard link structure */}
                    <a href="/campaigns/new" className="inline-flex h-10 px-4 py-2 text-sm bg-brand-blue text-white hover:bg-brand-blue-hover hover:-translate-y-[1px] hover:shadow-md items-center justify-center whitespace-nowrap rounded-[var(--radius-md)] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2">
                        <Plus className="mr-2 h-4 w-4" />
                        New Campaign
                    </a>
                </div>
            </div>

            <div className="bg-white rounded-[var(--radius-lg)] border border-gray-200">
                <DataTable data={filteredData} columns={columns} pagination={{ currentPage: 1, totalPages: 3, onPageChange: () => { } }} />
            </div>
        </div>
    );
}
