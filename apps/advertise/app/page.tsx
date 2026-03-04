"use client";

import * as React from "react";
import { StatsRow, Card, CardHeader, CardTitle, CardContent, DataTable, Badge } from "@adgate/ui";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const impressionsData = [
    { name: "1", impressions: 4000 }, { name: "5", impressions: 3000 }, { name: "10", impressions: 2000 },
    { name: "15", impressions: 6000 }, { name: "20", impressions: 9000 }, { name: "25", impressions: 11000 }, { name: "30", impressions: 15000 }
];

const campaignPerformanceData = [
    { name: "Summer Promo", impressions: 15400 },
    { name: "Local Lunch", impressions: 12000 },
    { name: "Happy Hour", impressions: 8500 },
    { name: "Weekend Special", impressions: 6200 },
    { name: "Dinner Deal", impressions: 4000 },
];

const topCampaignsData = [
    { id: 1, name: "Summer Promo", spent: "$120.00", impressions: 15400, cpm: "$7.79", status: "Active" },
    { id: 2, name: "Local Lunch", spent: "$85.50", impressions: 12000, cpm: "$7.12", status: "Active" },
    { id: 3, name: "Happy Hour", spent: "$150.00", impressions: 8500, cpm: "$17.64", status: "Paused" },
    { id: 4, name: "Weekend Special", spent: "$40.00", impressions: 6200, cpm: "$6.45", status: "Active" },
    { id: 5, name: "Dinner Deal", spent: "$20.00", impressions: 4000, cpm: "$5.00", status: "Ended" },
];

export default function AdvertiserDashboard() {
    const stats = [
        { label: "Active Campaigns", value: "3", trend: { value: "1", isPositive: true } },
        { label: "Total Impressions (this month)", value: "46.1K", trend: { value: "12%", isPositive: true } },
        { label: "Avg CPM", value: "$8.42", trend: { value: "5%", isPositive: false } },
        { label: "Wallet Balance", value: "$340.50" },
    ];

    const columns = [
        { header: "Campaign Name", key: "name", cell: (item: any) => <span className="font-medium text-gray-900">{item.name}</span> },
        { header: "Budget Spent", key: "spent", cell: (item: any) => <span className="text-gray-900">{item.spent}</span> },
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
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Dashboard</h1>
                <p className="text-sm text-gray-500">Overview of your advertising performance and spend.</p>
            </div>

            <StatsRow stats={stats} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Impressions Over Time</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={impressionsData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                    <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={val => `${val / 1000}k`} />
                                    <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                    <Line type="monotone" dataKey="impressions" stroke="#0F4C81" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Top Campaigns</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={campaignPerformanceData} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 30 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                    <XAxis type="number" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={val => `${val / 1000}k`} />
                                    <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" width={100} />
                                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                    <Bar dataKey="impressions" fill="#E94560" radius={[0, 4, 4, 0]} barSize={24} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Campaigns</h2>
                <DataTable data={topCampaignsData} columns={columns} pagination={{ currentPage: 1, totalPages: 1, onPageChange: () => { } }} />
            </div>
        </div>
    );
}
