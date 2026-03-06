import client from '../client';
import type { Wallet, Transaction } from '@adgate/types';

export async function getWallet(): Promise<Wallet> {
    const { data } = await client.get<Wallet>('/wallet');
    return data;
}

export async function topupWallet(amountCents: number): Promise<{ clientSecret: string }> {
    const { data } = await client.post<{ clientSecret: string }>('/wallet/topup', { amountCents });
    return data;
}

export async function listTransactions(): Promise<Transaction[]> {
    const { data } = await client.get<Transaction[]>('/wallet/transactions');
    return data;
}
