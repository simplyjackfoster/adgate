"use client";

import { useEffect, useState } from "react";
import { useRequireAuth } from '@adgate/auth';
import { getAnalyticsOverview } from '@adgate/api-client';
import { Card, CardTitle, CardContent, StatsRow, CardDescription, CardHeader } from "@adgate/ui";

export default function EarningsPage() {
    useRequireAuth();
    const [data, setData] = useState<any>(null);

    useEffect(() => {
        getAnalyticsOverview().then((res: any) => setData(res)).catch(console.error);
    }, []);

    const totalCents = data?.revenueEarnedCents || 0;
    const revSourceMap = data?.revenueBySource || { adgate: 0, google: 0, meta: 0, amazon: 0 };
    const progCents = totalCents - (revSourceMap.adgate || 0);

    const stats = [
        { label: "Available for Payout", value: `$${(totalCents / 100).toFixed(2)}` },
        { label: "Pending Processing", value: "$0.00" },
        { label: "Total Lifetime Earnings", value: `$${(totalCents / 100).toFixed(2)}` }
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Earnings</h1>
                <p className="text-sm text-gray-500">View your revenue and payout history.</p>
            </div>

            <StatsRow stats={stats} />

            <Card>
                <CardHeader>
                    <CardTitle>Earnings Sources (Last 30 Days)</CardTitle>
                    <CardDescription>Your revenue is gathered from the AdGate native network and multiple programmatic partners.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between border-b pb-4 mb-4">
                        <div>
                            <div className="font-medium text-gray-900">AdGate Native</div>
                            <div className="text-sm text-gray-500">Direct sold campaigns</div>
                        </div>
                        <div className="font-semibold text-lg text-gray-900">${((revSourceMap.adgate || 0) / 100).toFixed(2)}</div>
                    </div>
                    <div className="flex items-center justify-between pb-2">
                        <div>
                            <div className="font-medium text-gray-900">Programmatic Bidding</div>
                            <div className="text-sm text-gray-500">Google, Meta, and Amazon</div>
                        </div>
                        <div className="font-semibold text-lg text-green-600">${(progCents / 100).toFixed(2)}</div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-6">
                    <CardTitle className="mb-4">Payout History</CardTitle>
                    <div className="text-sm text-gray-500 text-center py-8">
                        No payouts have been processed yet. Payouts occur automatically on the 1st of each month.
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
