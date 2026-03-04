"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent, Button, DataTable, Input } from "@adgate/ui";
import { CreditCard, Plus, ArrowUpRight, ArrowDownLeft } from "lucide-react";

const txHistoryData = [
    { id: 1, date: "Jun 15, 2026", type: "Charge", description: "Campaign Spend: Summer Promo", amount: "-$120.00", balance: "$340.50" },
    { id: 2, date: "Jun 01, 2026", type: "Top-up", description: "Wallet Funding via Stripe", amount: "+$500.00", balance: "$460.50" },
    { id: 3, date: "May 28, 2026", type: "Charge", description: "Campaign Spend: Local Lunch", amount: "-$85.50", balance: "-$40.00" },
    { id: 4, date: "May 15, 2026", type: "Top-up", description: "Wallet Funding via Stripe", amount: "+$200.00", balance: "$45.50" },
];

export default function WalletPage() {
    const [topupAmount, setTopupAmount] = React.useState("100");

    const columns = [
        { header: "Date", key: "date", cell: (item: any) => <span className="text-gray-500 text-sm">{item.date}</span> },
        {
            header: "Type", key: "type", cell: (item: any) => (
                <span className="flex items-center gap-1.5 text-sm font-medium">
                    {item.type === "Top-up" ? <ArrowUpRight className="h-4 w-4 text-success" /> : <ArrowDownLeft className="h-4 w-4 text-gray-400" />}
                    {item.type}
                </span>
            )
        },
        { header: "Description", key: "description", cell: (item: any) => <span className="text-gray-900 font-medium">{item.description}</span> },
        {
            header: "Amount", key: "amount", cell: (item: any) => (
                <span className={item.amount.startsWith("+") ? "text-success font-medium" : "text-gray-900 font-medium"}>
                    {item.amount}
                </span>
            )
        },
        { header: "Balance After", key: "balance", cell: (item: any) => <span className="text-gray-500 font-mono text-xs">{item.balance}</span> },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Wallet</h1>
                <p className="text-sm text-gray-500">Manage your payment methods and account balance.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Wallet Balance Hero */}
                <Card className="lg:col-span-1 border-0 bg-gray-900 text-white shadow-xl bg-[url('https://www.transparenttextures.com/patterns/black-scales.png')]">
                    <CardContent className="p-8 flex flex-col h-full justify-center">
                        <p className="text-gray-400 font-medium tracking-wide text-sm flex items-center gap-2 uppercase">
                            Available Balance
                        </p>
                        <h2 className="mt-2 text-5xl font-bold tracking-tight">$340.50</h2>
                        <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-sm text-gray-400">
                            <span>Total pending spend:</span>
                            <span className="font-semibold text-white">$12.50</span>
                        </div>
                    </CardContent>
                </Card>

                {/* Top-Up Section */}
                <Card className="lg:col-span-2">
                    <CardHeader>
                        <CardTitle>Add Funds</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-6">
                            <div>
                                <p className="text-sm font-medium text-gray-900 mb-3">Select Amount</p>
                                <div className="flex flex-wrap gap-3">
                                    {["50", "100", "250", "500"].map((amt) => (
                                        <button
                                            key={amt}
                                            onClick={() => setTopupAmount(amt)}
                                            className={`px-6 py-2 rounded-lg font-medium text-sm transition-colors border ${topupAmount === amt
                                                    ? "bg-brand-blue text-white border-brand-blue"
                                                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                                }`}
                                        >
                                            ${amt}
                                        </button>
                                    ))}
                                    <div className="relative w-32">
                                        <Input
                                            placeholder="Custom"
                                            value={topupAmount}
                                            onChange={(e) => setTopupAmount(e.target.value)}
                                            type="number"
                                            className={`pl-6 ${!["50", "100", "250", "500"].includes(topupAmount) ? "border-brand-blue ring-[3px] ring-brand-blue/15" : ""}`}
                                        />
                                        <span className="absolute left-3 top-2.5 text-gray-500 text-sm">$</span>
                                    </div>
                                </div>
                            </div>

                            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
                                <div className="flex items-center justify-between mb-4">
                                    <p className="text-sm font-medium text-gray-900 flex items-center gap-2">
                                        <CreditCard className="w-4 h-4 text-brand-blue" />
                                        Payment Method
                                    </p>
                                    <div className="flex items-center gap-1">
                                        <span className="h-5 w-8 bg-gray-200 rounded text-[8px] flex items-center justify-center font-bold">VISA</span>
                                        <span className="h-5 w-8 bg-gray-200 rounded text-[8px] flex items-center justify-center font-bold">MC</span>
                                    </div>
                                </div>

                                {/* Fake Stripe Elements Container */}
                                <div className="space-y-3">
                                    <div className="h-10 w-full bg-white border border-gray-300 rounded-[var(--radius-md)] flex items-center px-3 shadow-sm placeholder:text-gray-400">
                                        <span className="text-gray-400 text-sm">Card number</span>
                                    </div>
                                    <div className="flex gap-3">
                                        <div className="h-10 flex-1 bg-white border border-gray-300 rounded-[var(--radius-md)] flex items-center px-3 shadow-sm placeholder:text-gray-400">
                                            <span className="text-gray-400 text-sm">MM / YY</span>
                                        </div>
                                        <div className="h-10 flex-1 bg-white border border-gray-300 rounded-[var(--radius-md)] flex items-center px-3 shadow-sm placeholder:text-gray-400">
                                            <span className="text-gray-400 text-sm">CVC</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Button className="w-full sm:w-auto" size="lg">
                                <Plus className="w-4 h-4 mr-2" />
                                Add ${topupAmount || "0"} to Wallet
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Transaction History</CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                    <DataTable data={txHistoryData} columns={columns} pagination={{ currentPage: 1, totalPages: 1, onPageChange: () => { } }} />
                </CardContent>
            </Card>
        </div>
    );
}
