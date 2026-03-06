"use client";

import * as React from "react";
import { Button, Card, DataTable, useToast, EmptyState } from "@adgate/ui";
import { listCreatives, getPresignedUrl } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function CreativesPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [creatives, setCreatives] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [uploading, setUploading] = React.useState(false);

    const loadCreatives = React.useCallback(async () => {
        if (!user) return;
        try {
            const data = await listCreatives();
            setCreatives(data || []);
        } catch (error) {
            console.error(error);
            toast.error("Failed to load creatives");
        } finally {
            setLoading(false);
        }
    }, [user, toast]);

    React.useEffect(() => {
        loadCreatives();
    }, [loadCreatives]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        try {
            const { url, creativeId } = await getPresignedUrl(file.name, file.type);

            // In a real app we'd fetch(url, { method: 'PUT', body: file })
            // Mocking successful upload since S3 isn't actually provisioned yet
            toast.success("Creative uploaded placeholder successfully!");

            loadCreatives();
        } catch (error: any) {
            toast.error(error.message || "Upload failed");
        } finally {
            setUploading(false);
        }
    };

    const columns = [
        { header: "Preview", key: "preview", render: (c: any) => <div className="w-16 h-10 bg-gray-200 rounded flex items-center justify-center text-xs text-gray-500 overflow-hidden">{c.type}</div> },
        { header: "Headline", key: "headline" },
        { header: "Type", key: "type" },
        { header: "Status", key: "status" },
        { header: "Duration", key: "duration_seconds", render: (c: any) => c.duration_seconds + "s" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Creatives</h1>
                    <p className="text-sm text-gray-500">Manage your ad media and videos.</p>
                </div>
                <div>
                    <input
                        type="file"
                        accept="video/mp4,image/jpeg,image/png"
                        id="creative-upload"
                        className="hidden"
                        onChange={handleUpload}
                        disabled={uploading}
                    />
                    <label htmlFor="creative-upload">
                        <Button asChild isLoading={uploading} className="cursor-pointer">
                            <span>Upload Media</span>
                        </Button>
                    </label>
                </div>
            </div>

            <Card className="p-0">
                <DataTable
                    data={creatives}
                    columns={columns}
                    isLoading={loading}
                    emptyState={
                        <EmptyState
                            icon={
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                </svg>
                            }
                            heading="No Creatives"
                            subtext="Upload a video or image to be used in your campaigns."
                        />
                    }
                />
            </Card>
        </div>
    );
}
