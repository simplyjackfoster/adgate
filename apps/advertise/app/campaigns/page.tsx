"use client";

import * as React from "react";
import { Button, Card, DataTable, Modal, Input, ToastProvider, useToast, EmptyState } from "@adgate/ui";
import { listCampaigns, createCampaign } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function CampaignsPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [campaigns, setCampaigns] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [isModalOpen, setModalOpen] = React.useState(false);
    const [formData, setFormData] = React.useState({
        name: '',
        budget_cents: 10000,
        cpm_cents: 70,
        start_date: new Date().toISOString().split('T')[0],
        end_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        target_radius_km: 10,
        target_lat: 40.7128,
        target_lng: -74.0060
    });
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const loadCampaigns = React.useCallback(async () => {
        if (!user) return;
        try {
            const data = await listCampaigns();
            setCampaigns(data || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load campaigns");
        } finally {
            setLoading(false);
        }
    }, [user, toast]);

    React.useEffect(() => {
        loadCampaigns();
    }, [loadCampaigns]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await createCampaign({ ...formData } as any);
            toast.success("Campaign created");
            setModalOpen(false);
            loadCampaigns();
        } catch (error: any) {
            toast.error(error.message || "Failed to create campaign");
        } finally {
            setIsSubmitting(false);
        }
    };

    const columns = [
        { header: "Name", key: "name" },
        { header: "Status", key: "status" },
        { header: "Budget", key: "budget_cents", render: (c: any) => "$" + (c.budget_cents / 100).toFixed(2) },
        { header: "Spent", key: "spent", render: (c: any) => "$" + ((c.spent_cents || 0) / 100).toFixed(2) },
        { header: "CPM", key: "cpm", render: (c: any) => "$" + (c.cost_per_impression_cents / 100).toFixed(2) },
        { header: "Impressions", key: "impressions", render: (c: any) => c.stats?.impressions || 0 },
        { header: "CTR", key: "ctr", render: (c: any) => ((c.stats?.ctr || 0) * 100).toFixed(2) + "%" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Campaigns</h1>
                    <p className="text-sm text-gray-500">Manage your ad campaigns and target areas.</p>
                </div>
                <Button onClick={() => setModalOpen(true)}>Create Campaign</Button>
            </div>

            <Card className="p-0">
                <DataTable
                    data={campaigns}
                    columns={columns}
                    isLoading={loading}
                    emptyState={
                        <EmptyState
                            icon={
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2z" />
                                </svg>
                            }
                            heading="No Campaigns"
                            subtext="Create your first campaign to start reaching local customers."
                            action={{ label: "Create Campaign", onClick: () => setModalOpen(true) }}
                        />
                    }
                />
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                title="Create Campaign"
                footer={<Button variant="primary" onClick={handleCreate} isLoading={isSubmitting}>Create</Button>}
            >
                <form className="space-y-4" onSubmit={handleCreate}>
                    <Input
                        label="Campaign Name"
                        value={formData.name}
                        onChange={(e) => setFormData(f => ({ ...f, name: e.target.value }))}
                        required
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Budget ($)"
                            type="number"
                            min="10"
                            value={formData.budget_cents / 100}
                            onChange={(e) => setFormData(f => ({ ...f, budget_cents: parseFloat(e.target.value) * 100 }))}
                            required
                        />
                        <Input
                            label="CPM ($)"
                            type="number"
                            step="0.01"
                            value={formData.cpm_cents / 100}
                            onChange={(e) => setFormData(f => ({ ...f, cpm_cents: parseFloat(e.target.value) * 100 }))}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Input
                            label="Start Date"
                            type="date"
                            value={formData.start_date}
                            onChange={(e) => setFormData(f => ({ ...f, start_date: e.target.value }))}
                            required
                        />
                        <Input
                            label="End Date"
                            type="date"
                            value={formData.end_date}
                            onChange={(e) => setFormData(f => ({ ...f, end_date: e.target.value }))}
                            required
                        />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <Input
                            label="Lat"
                            type="number"
                            step="0.0001"
                            value={formData.target_lat}
                            onChange={(e) => setFormData(f => ({ ...f, target_lat: parseFloat(e.target.value) }))}
                            required
                        />
                        <Input
                            label="Lng"
                            type="number"
                            step="0.0001"
                            value={formData.target_lng}
                            onChange={(e) => setFormData(f => ({ ...f, target_lng: parseFloat(e.target.value) }))}
                            required
                        />
                        <Input
                            label="Radius (km)"
                            type="number"
                            min="1"
                            value={formData.target_radius_km}
                            onChange={(e) => setFormData(f => ({ ...f, target_radius_km: parseFloat(e.target.value) }))}
                            required
                        />
                    </div>
                </form>
            </Modal>
        </div>
    );
}
