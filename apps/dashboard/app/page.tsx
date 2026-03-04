"use client";

import * as React from "react";
import { StatsRow, Card, CardHeader, CardTitle, CardContent, DataTable, Badge } from "@adgate/ui";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const scanData = [
    { name: "1", scans: 40 }, { name: "5", scans: 30 }, { name: "10", scans: 20 },
    { name: "15", scans: 60 }, { name: "20", scans: 90 }, { name: "25", scans: 110 }, { name: "30", scans: 150 }
];

const qrCodeData = [
    { name: "Table 1-5", value: 400 },
    { name: "Bar Area", value: 300 },
    { name: "Patio", value: 300 },
    { name: "Entrance", value: 200 },
];
const COLORS = ["#0F4C81", "#E94560", "#10b981", "#f59e0b"];

const recentActivityData = [
    { id: 1, name: "Table 12", location: "Main Dining", lastScanned: "2 mins ago", scansToday: 45, status: "Active" },
    { id: 2, name: "Bar Top Left", location: "Bar Area", lastScanned: "15 mins ago", scansToday: 12, status: "Active" },
    { id: 3, name: "Patio Entrance", location: "Patio", lastScanned: "1 hour ago", scansToday: 8, status: "Inactive" },
    { id: 4, name: "Host Stand", location: "Entrance", lastScanned: "3 hours ago", scansToday: 65, status: "Active" },
    { id: 5, name: "Table 2", location: "Main Dining", lastScanned: "5 hours ago", scansToday: 21, status: "Active" },
];

export default function OverviewPage() {
    const stats = [
        { label: "Total Scans (this month)", value: "1,248", trend: { value: "12%", isPositive: true } },
        { label: "Revenue Earned", value: "$412.50", trend: { value: "8%", isPositive: true } },
        { label: "Active QR Codes", value: "24" },
        { label: "Avg Daily Scans", value: "41", trend: { value: "2%", isPositive: false } },
    ];

    const columns = [
        { header: "QR Code Name", key: "name", cell: (item: any) => <span className="font-medium text-gray-900">{item.name}</span> },
        { header: "Location", key: "location", cell: (item: any) => <span className="text-gray-500">{item.location}</span> },
        { header: "Last Scanned", key: "lastScanned", cell: (item: any) => <span className="text-gray-500">{item.lastScanned}</span> },
        { header: "Scans Today", key: "scansToday", cell: (item: any) => <span className="text-gray-900">{item.scansToday}</span> },
        { header: "Status", key: "status", cell: (item: any) => <Badge variant={item.status === "Active" ? "success" : "neutral"}>{item.status}</Badge> },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Overview</h1>
                <p className="text-sm text-gray-500">Monitor your QR scans and earnings across all locations.</p>
            </div>

            <StatsRow stats={stats} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Daily Scans (Last 30 Days)</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={scanData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                    <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                    <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                    <Line type="monotone" dataKey="scans" stroke="#0F4C81" strokeWidth={3} dot={{ r: 4, fill: "#0F4C81", strokeWidth: 0 }} activeDot={{ r: 6 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Top QR Codes by Volume</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie data={qrCodeData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={2} dataKey="value">
                                        {qrCodeData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div>
                <h2 className="mb-4 text-lg font-semibold text-gray-900">Recent Activity</h2>
                <DataTable data={recentActivityData} columns={columns} pagination={{ currentPage: 1, totalPages: 1, onPageChange: () => { } }} />
            </div>
        </div>
    );
}
