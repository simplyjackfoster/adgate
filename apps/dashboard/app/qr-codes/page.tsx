"use client";

import * as React from "react";
import { Button, Card, CardTitle, DataTable, Modal, Input, ToastProvider, useToast, EmptyState } from "@adgate/ui";
import { listQRCodes, createQRCode } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function QRCodesPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [qrCodes, setQRCodes] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [isModalOpen, setModalOpen] = React.useState(false);
    const [formData, setFormData] = React.useState({ label: '', menuUrl: '' });
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const loadQRCodes = React.useCallback(async () => {
        if (!user) return;
        try {
            // Usually we'd get restaurantId from profile context. 
            // In a real app we'd fetch profile first. Mocking restaurant ID for now.
            const restaurantId = "rest_mock_123";
            const data = await listQRCodes(restaurantId);
            setQRCodes(data || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load QR codes");
        } finally {
            setLoading(false);
        }
    }, [user, toast]);

    React.useEffect(() => {
        loadQRCodes();
    }, [loadQRCodes]);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await createQRCode({
                label: formData.label,
                menuUrl: formData.menuUrl,
                adEnabled: true,
                restaurantId: "rest_mock_123" // Mock
            } as any);
            toast.success("QR Code created");
            setModalOpen(false);
            setFormData({ label: '', menuUrl: '' });
            loadQRCodes();
        } catch (error) {
            toast.error("Failed to create QR code");
        } finally {
            setIsSubmitting(false);
        }
    };

    const columns = [
        { header: "Label", key: "label" },
        { header: "Menu URL", key: "menu_url" },
        { header: "Ad Enabled", key: "ad_enabled", render: (item: any) => item.ad_enabled ? 'Yes' : 'No' },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">QR Codes</h1>
                    <p className="text-sm text-gray-500">Manage the QR codes placed in your restaurant.</p>
                </div>
                <Button onClick={() => setModalOpen(true)}>Create QR Code</Button>
            </div>

            <Card className="p-0">
                <DataTable
                    data={qrCodes}
                    columns={columns}
                    isLoading={loading}
                    emptyState={
                        <EmptyState
                            icon={
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1z" />
                                </svg>
                            }
                            heading="No QR Codes"
                            subtext="You haven't created any QR codes yet."
                            action={{ label: "Create QR Code", onClick: () => setModalOpen(true) }}
                        />
                    }
                />
            </Card>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                title="Create QR Code"
                footer={<Button variant="primary" onClick={handleCreate} isLoading={isSubmitting}>Create</Button>}
            >
                <form className="space-y-4" onSubmit={handleCreate}>
                    <Input
                        label="Label (e.g. Table 1)"
                        value={formData.label}
                        onChange={(e) => setFormData(f => ({ ...f, label: e.target.value }))}
                        required
                    />
                    <Input
                        label="Menu URL"
                        type="url"
                        value={formData.menuUrl}
                        onChange={(e) => setFormData(f => ({ ...f, menuUrl: e.target.value }))}
                        required
                    />
                </form>
            </Modal>
        </div>
    );
}
