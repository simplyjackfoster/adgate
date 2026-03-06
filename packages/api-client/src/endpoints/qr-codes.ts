import client from '../client';
import type { QRCode } from '@adgate/types';

export async function listQRCodes(restaurantId: string): Promise<QRCode[]> {
    const { data } = await client.get<QRCode[]>('/qr-codes', {
        params: { restaurantId }
    });
    return data;
}

export async function createQRCode(payload: { label: string; menuUrl: string; adEnabled: boolean }): Promise<QRCode> {
    const { data } = await client.post<QRCode>('/qr-codes', payload);
    return data;
}
