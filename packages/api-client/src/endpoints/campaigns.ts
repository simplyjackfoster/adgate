import client from '../client';
import type { Campaign, CampaignStats } from '@adgate/types';

export type CampaignWithStats = Campaign & { stats: CampaignStats };

export async function listCampaigns(): Promise<CampaignWithStats[]> {
    const { data } = await client.get<CampaignWithStats[]>('/campaigns');
    return data;
}

export async function createCampaign(payload: Partial<Campaign>): Promise<Campaign> {
    const { data } = await client.post<Campaign>('/campaigns', payload);
    return data;
}
