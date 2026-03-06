"use client";

import * as React from "react";
import { Card, CardTitle, CardContent, StatsRow } from "@adgate/ui";

export default function EarningsPage() {
    const stats = [
        { label: "Available for Payout", value: "$142.50" },
        { label: "Pending Processing", value: "$45.00" },
        { label: "Total Lifetime Earnings", value: "$1,204.00" }
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Earnings</h1>
                <p className="text-sm text-gray-500">View your revenue and payout history.</p>
            </div>

            <StatsRow stats={stats} />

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
