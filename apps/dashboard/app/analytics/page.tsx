"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent, Select, DataTable } from "@adgate/ui";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const analyticsData = [
    { name: "Mon", scans: 400, impressions: 380, revenue: 120 },
    { name: "Tue", scans: 300, impressions: 290, revenue: 90 },
    { name: "Wed", scans: 550, impressions: 500, revenue: 160 },
    { name: "Thu", scans: 450, impressions: 420, revenue: 140 },
    { name: "Fri", scans: 700, impressions: 680, revenue: 220 },
    { name: "Sat", scans: 900, impressions: 850, revenue: 310 },
    { name: "Sun", scans: 850, impressions: 800, revenue: 290 }
];

const breakdownData = [
    { id: 1, name: "Table 1-5", scans: 1240, impressions: 1100, ctr: "4.2%", revenue: "$45.20" },
    { id: 2, name: "Bar Area", scans: 890, impressions: 800, ctr: "3.8%", revenue: "$32.10" },
    { id: 3, name: "Patio", scans: 750, impressions: 720, ctr: "5.1%", revenue: "$28.40" },
    { id: 4, name: "Entrance", scans: 420, impressions: 400, ctr: "2.9%", revenue: "$14.80" },
];

export default function AnalyticsPage() {
    const columns = [
        { header: "QR Code", key: "name", cell: (item: any) => <span className="font-medium">{item.name}</span>, sortable: true },
        { header: "Scans", key: "scans", cell: (item: any) => item.scans, sortable: true },
        { header: "Ad Impressions", key: "impressions", cell: (item: any) => item.impressions, sortable: true },
        { header: "Click Rate", key: "ctr", cell: (item: any) => item.ctr, sortable: true },
        { header: "Revenue", key: "revenue", cell: (item: any) => <span className="font-medium text-success">{item.revenue}</span>, sortable: true },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Analytics</h1>
                    <p className="text-sm text-gray-500">Dive deeper into scan engagement and monetization.</p>
                </div>
                <div className="w-full sm:w-48">
                    <Select
                        options={[
                            { label: "Last 7 Days", value: "7d" },
                            { label: "Last 30 Days", value: "30d" },
                            { label: "Last 90 Days", value: "90d" },
                        ]}
                    />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={analyticsData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                <YAxis yAxisId="left" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                <YAxis yAxisId="right" orientation="right" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={val => `$${val}`} />
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                <Legend iconType="circle" wrapperStyle={{ paddingTop: "20px" }} />
                                <Line yAxisId="left" name="Scans" type="monotone" dataKey="scans" stroke="#0F4C81" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                <Line yAxisId="left" name="Impressions" type="monotone" dataKey="impressions" stroke="#9CA3AF" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                                <Line yAxisId="right" name="Revenue" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Geographic Heatmap</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {/* Map Placeholder */}
                        <div className="flex h-[300px] items-center justify-center rounded-lg bg-gray-100 border border-dashed border-gray-300">
                            <div className="text-center">
                                <div className="bg-white p-3 rounded-full mb-3 shadow-sm inline-block">
                                    <svg className="w-8 h-8 text-brand-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <p className="font-medium text-gray-900">Google Maps API</p>
                                <p className="text-xs text-gray-500 mt-1">Heatmap tile visualization</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Breakdown by QR Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <DataTable data={breakdownData} columns={columns} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
