"use client";

import * as React from "react";
import { StatsRow, Card, CardTitle, DataTable } from "@adgate/ui";
import { getWallet, listCampaigns } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";
import { useRouter } from "next/navigation";

export default function OverviewPage() {
    const { user, isLoading: authLoading } = useUser();
    const router = useRouter();
    const [wallet, setWallet] = React.useState<any>(null);
    const [campaigns, setCampaigns] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        if (!authLoading && !user) router.replace('/api/auth/login');
    }, [authLoading, user, router]);

    React.useEffect(() => {
        if (user) {
            Promise.all([
                getWallet().catch(() => ({ balance_cents: 0 })), // mock fallback
                listCampaigns().catch(() => [])
            ]).then(([w, c]) => {
                setWallet(w);
                setCampaigns(c);
                setLoading(false);
            });
        }
    }, [user]);

    if (authLoading || loading) return <div className="p-8 text-center bg-white rounded-lg border border-gray-200">Loading dashboard...</div>;

    const totalImpressions = campaigns.reduce((acc, c) => acc + (c.stats?.impressions || 0), 0);
    const totalSpent = campaigns.reduce((acc, c) => acc + (c.spent_cents || 0), 0);

    const stats = [
        { label: "Wallet Balance", value: "$" + ((wallet?.balance_cents || 0) / 100).toFixed(2), icon: <div /> },
        { label: "Active Campaigns", value: campaigns.filter(c => c.status === 'active').length.toString(), icon: <div /> },
        { label: "Total Impressions", value: totalImpressions.toString(), icon: <div /> },
        { label: "Total Spent", value: "$" + (totalSpent / 100).toFixed(2), icon: <div /> },
    ];

    const columns: any[] = [
        { header: "Campaign Name", key: "name" },
        { header: "Status", key: "status" },
        { header: "Impressions", key: "impressions", render: (c: any) => c.stats?.impressions || 0 },
        { header: "Spent", key: "spent", render: (c: any) => "$" + ((c.spent_cents || 0) / 100).toFixed(2) },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Advertiser Overview</h1>
                <p className="text-sm text-gray-500">Monitor your ad campaigns and wallet balance.</p>
            </div>

            <StatsRow stats={stats} />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                <Card className="lg:col-span-5 p-0">
                    <div className="p-6 border-b border-gray-200">
                        <CardTitle>Recent Campaigns</CardTitle>
                    </div>
                    <DataTable
                        data={campaigns.slice(0, 5)}
                        columns={columns}
                        emptyState="No campaigns running yet."
                    />
                </Card>
            </div>
        </div>
    );
}
