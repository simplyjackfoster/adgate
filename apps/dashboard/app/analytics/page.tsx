"use client";

import * as React from "react";
import { Card, CardTitle, CardContent } from "@adgate/ui";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const scanData = [
    { name: "Day 1", scans: 40 }, { name: "Day 5", scans: 30 }, { name: "Day 10", scans: 20 },
    { name: "Day 15", scans: 60 }, { name: "Day 20", scans: 90 }, { name: "Day 25", scans: 110 }, { name: "Day 30", scans: 150 }
];

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Analytics</h1>
                <p className="text-sm text-gray-500">Deep dive into your scan performance and audience.</p>
            </div>

            <Card className="p-0">
                <CardContent className="p-6">
                    <CardTitle className="mb-4">Scan Volume Over Time</CardTitle>
                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={scanData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                <Tooltip contentStyle={{ borderRadius: "8px", border: "none" }} />
                                <Line type="monotone" dataKey="scans" stroke="#0F4C81" strokeWidth={3} dot={{ r: 4, fill: "#0F4C81", strokeWidth: 0 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
