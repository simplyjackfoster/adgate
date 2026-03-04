"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent, Button, DataTable, Badge } from "@adgate/ui";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { ExternalLink, HelpCircle } from "lucide-react";

const earningsData = [
    { month: "Jan", amount: 120 },
    { month: "Feb", amount: 180 },
    { month: "Mar", amount: 240 },
    { month: "Apr", amount: 310 },
    { month: "May", amount: 280 },
    { month: "Jun", amount: 410 },
];

const payoutHistory = [
    { id: "1", date: "Jun 01, 2026", amount: "$412.50", status: "Paid", ref: "po_1234abcd" },
    { id: "2", date: "May 01, 2026", amount: "$280.00", status: "Paid", ref: "po_5678efgh" },
    { id: "3", date: "Apr 01, 2026", amount: "$310.25", status: "Paid", ref: "po_9012ijkl" },
];

export default function EarningsPage() {
    const [stripeConnected, setStripeConnected] = React.useState(false);

    const columns = [
        { header: "Date", key: "date", cell: (item: any) => <span className="font-medium">{item.date}</span> },
        { header: "Amount", key: "amount", cell: (item: any) => <span className="text-gray-900">{item.amount}</span> },
        { header: "Status", key: "status", cell: (item: any) => <Badge variant="success">{item.status}</Badge> },
        { header: "Stripe Ref", key: "ref", cell: (item: any) => <span className="font-mono text-xs text-gray-500">{item.ref}</span> },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Earnings</h1>
                <p className="text-sm text-gray-500">Track your generated passive revenue from Ad campaigns.</p>
            </div>

            {!stripeConnected && (
                <Card className="border-warning bg-warning-bg shadow-none relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                        <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>
                    </div>
                    <CardContent className="p-6 relative z-10">
                        <h3 className="text-lg font-bold text-gray-900">Action Required: Connect to Stripe</h3>
                        <p className="mt-1 text-sm text-gray-800 max-w-2xl">
                            You've earned revenue, but we can't pay you out yet! Please connect your bank account via Stripe Connect to receive your monthly deposits.
                        </p>
                        <div className="mt-4">
                            <Button onClick={() => setStripeConnected(true)}>
                                Connect Stripe Account
                                <ExternalLink className="ml-2 h-4 w-4" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 border-0 bg-brand-blue text-white shadow-xl bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]">
                    <CardContent className="p-8 flex flex-col h-full justify-center">
                        <p className="text-brand-blue-light font-medium uppercase tracking-wider text-sm flex items-center gap-1">
                            Lifetime Earnings
                            <HelpCircle className="h-4 w-4 opacity-70 cursor-help" />
                        </p>
                        <h2 className="mt-2 text-5xl font-bold tracking-tight">$1,540.00</h2>
                        <div className="mt-6 pt-6 border-t border-white/20">
                            <p className="text-sm border border-white/30 rounded-full px-3 py-1 inline-block bg-white/10 backdrop-blur-sm">
                                Next Payout: <strong>$412.50</strong> on July 1st
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Monthly Revenue</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[250px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={earningsData} margin={{ top: 5, right: 0, bottom: 5, left: -20 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="month" axisLine={false} tickLine={false} tickMargin={10} className="text-xs" />
                                    <YAxis axisLine={false} tickLine={false} tickMargin={10} className="text-xs" tickFormatter={val => `$${val}`} />
                                    <Tooltip cursor={{ fill: 'rgba(0,0,0,0.05)' }} contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "var(--shadow-md)" }} />
                                    <Bar dataKey="amount" fill="#0F4C81" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Payout History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <DataTable data={payoutHistory} columns={columns} />
                </CardContent>
            </Card>
        </div>
    );
}
