import client from '../client';

export interface ReportRow {
    campaignName: string;
    creativeHeadline: string;
    date: string;
    impressions: number;
    completedImpressions: number;
    skippedImpressions: number;
    completionRatePct: number;
    spendCents: number;
    spendFormatted: string; // "$12.34"
}

export async function getReport(params: {
    from: string;
    to: string;
    campaignId?: string;
    format?: 'json' | 'csv';
}): Promise<ReportRow[] | Blob> {
    const cleanParams = Object.fromEntries(Object.entries(params).filter(([_, v]) => v !== undefined));
    const query = new URLSearchParams(cleanParams as Record<string, string>).toString();

    if (params.format === 'csv') {
        const res = await client.get(`/reports?${query}`, { responseType: 'blob' });
        return res.data as Blob;
    }

    const res = await client.get<ReportRow[]>(`/reports?${query}`);
    return res.data;
}
