import client from '../client';
import type { Restaurant } from '@adgate/types';

export async function getProfile(): Promise<Restaurant> {
    const { data } = await client.get<Restaurant>('/restaurants/me');
    return data;
}
