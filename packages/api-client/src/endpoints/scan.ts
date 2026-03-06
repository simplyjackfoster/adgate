import { ScanResponse } from '@adgate/types';

export async function getScanData(qrCode: string): Promise<ScanResponse> {
    // Public endpoint — no auth
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/scan/${qrCode}`);
    if (!res.ok) throw new Error('QR code not found');
    return res.json();
}

export async function postImpression(data: {
    qrCodeId: string;
    campaignId: string;
    creativeId: string;
    deviceFpHash: string;
    skippedAtSeconds?: number;
    completed: boolean;
}): Promise<void> {
    await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/impressions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        keepalive: true, // Fire-and-forget even on page unload
    });
}
