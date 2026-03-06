export type WalletTransactionType = 'topup' | 'spend' | 'refund';

export interface Wallet {
    id: string;
    advertiserId: string;
    // Balance stored in cents to avoid floating-point issues
    balanceCents: number;
    currency: string; // ISO 4217, e.g. "USD"
    createdAt: string;
    updatedAt: string;
}

export interface WalletTransaction {
    id: string;
    walletId: string;
    advertiserId: string;
    type: WalletTransactionType;
    amountCents: number;
    description: string;
    stripePaymentIntentId?: string;
    createdAt: string;
}
