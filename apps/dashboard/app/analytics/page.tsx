"use client";

import { useEffect, useState } from "react";
import { useRequireAuth } from '@adgate/auth';
import { getAnalyticsOverview } from '@adgate/api-client';
import { Card, CardTitle, CardContent, CardHeader, CardDescription } from "@adgate/ui";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function AnalyticsPage() {
    useRequireAuth();
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getAnalyticsOverview()
            .then((res: any) => setData(res))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="p-8 animate-pulse text-gray-500">Loading analytics...</div>;

    const hasData = data && data.scansByDay && data.scansByDay.length > 0;
    const revSourceMap = data?.revenueBySource || { adgate: 0, google: 0, meta: 0, amazon: 0 };

    // For Stacked Bar Chart
    const sourceData = [
        { name: 'AdGate Native', value: revSourceMap.adgate / 100 },
        { name: 'Google Ads', value: revSourceMap.google / 100 },
        { name: 'Meta', value: revSourceMap.meta / 100 },
        { name: 'Amazon', value: revSourceMap.amazon / 100 },
    ].filter(d => d.value > 0);

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Analytics</h1>
                <p className="text-sm text-gray-500">Deep dive into your performance and revenue sources.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Scan Volume Over Time</CardTitle>
                        <CardDescription>Daily successful QR scans over the current period</CardDescription>
                    </CardHeader>
                    <CardContent className="px-0">
                        <div className="h-[300px] w-full px-6">
                            {!hasData ? (
                                <div className="flex bg-gray-50 rounded items-center h-full justify-center text-sm text-gray-400">No data available</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={data.scansByDay} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="date" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={(t: string) => t.split('-').slice(1).join('/')} />
                                        <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                        <Tooltip contentStyle={{ borderRadius: "8px", border: "none" }} />
                                        <Line type="monotone" dataKey="scans" stroke="#0F4C81" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Revenue by Source</CardTitle>
                        <CardDescription>Breakdown of earnings across programmatic networks and AdGate</CardDescription>
                    </CardHeader>
                    <CardContent className="px-0">
                        <div className="h-[300px] w-full px-6">
                            {sourceData.length === 0 ? (
                                <div className="flex bg-gray-50 rounded items-center h-full justify-center text-sm text-gray-400">No revenue data available</div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={sourceData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                        <XAxis dataKey="name" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                        <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={v => `$${v}`} />
                                        <Tooltip formatter={(val: number) => [`$${val.toFixed(2)}`, 'Revenue']} cursor={{ fill: '#f4f4f5' }} contentStyle={{ borderRadius: "8px", border: "none" }} />
                                        <Bar dataKey="value" fill="#10b981" radius={[4, 4, 0, 0]} barSize={40} />
                                    </BarChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
