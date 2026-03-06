import client from '../client';
import type { Creative } from '@adgate/types';

export async function listCreatives(): Promise<Creative[]> {
    const { data } = await client.get<Creative[]>('/creatives');
    return data;
}

export async function getPresignedUrl(filename: string, contentType: string): Promise<{ url: string; creativeId: string }> {
    const { data } = await client.get<{ url: string; creativeId: string }>('/creatives/upload-url', {
        params: { filename, contentType }
    });
    return data;
}
