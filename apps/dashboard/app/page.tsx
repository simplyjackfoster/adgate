"use client";

import * as React from "react";
import { StatsRow, Card, CardTitle, DataTable } from "@adgate/ui";
import { getAnalyticsOverview } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useRouter } from "next/navigation";

export default function OverviewPage() {
    const { user, isLoading: authLoading } = useUser();
    const router = useRouter();
    const [data, setData] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        if (!authLoading && !user) {
            router.replace('/api/auth/login');
        }
    }, [authLoading, user, router]);

    React.useEffect(() => {
        if (user) {
            getAnalyticsOverview('30d').then(setData).catch(console.error).finally(() => setLoading(false));
        }
    }, [user]);

    if (authLoading || loading) {
        return <div className="p-8 text-center bg-white rounded-lg border border-gray-200">Loading overview...</div>;
    }

    const stats = [
        { label: "Total Scans (this month)", value: data?.totalScans?.toString() || "0", change: data?.totalScansChange, icon: <div /> },
        { label: "Revenue Earned", value: "$" + ((data?.revenueEarnedCents || 0) / 100).toFixed(2), change: data?.revenueEarnedChange, icon: <div /> },
        { label: "Active QR Codes", value: data?.activeQRCodes?.toString() || "0", icon: <div /> },
        { label: "Avg Daily Scans", value: data?.avgDailyScans?.toString() || "0", icon: <div /> },
    ];

    const columns: any[] = [
        { header: "QR Code Name", key: "name" },
        { header: "Location", key: "location" },
        { header: "Last Scanned", key: "lastScanned" },
        { header: "Scans Today", key: "scansToday" },
        { header: "Status", key: "status" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Overview</h1>
                <p className="text-sm text-gray-500">Monitor your QR scans and earnings across all locations.</p>
            </div>

            <StatsRow stats={stats} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-5 p-6" hoverable>
                    <CardTitle>Recent Activity</CardTitle>
                    <div className="mt-4">
                        <DataTable
                            data={data?.topQRCodes || []}
                            columns={columns}
                            emptyState="No activity recorded yet."
                        />
                    </div>
                </Card>
            </div>
        </div>
    );
}
