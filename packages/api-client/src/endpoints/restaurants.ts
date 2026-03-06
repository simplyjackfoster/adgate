import client from '../client';
import type { Restaurant, NetworkOption, AdNetworkId } from '@adgate/types';

export async function getProfile(): Promise<Restaurant> {
    const { data } = await client.get<Restaurant>('/restaurants/me');
    return data;
}

export async function getNetworkOptions(): Promise<NetworkOption[]> {
    const res = await client.get<NetworkOption[]>('/restaurants/me/networks');
    return res.data;
}

export async function updateNetworkSettings(payload: {
    enabledNetworks: AdNetworkId[];
    networkPriority: AdNetworkId[];
}): Promise<void> {
    await client.put('/restaurants/me/networks', payload);
}
