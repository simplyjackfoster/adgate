export type CampaignStatus = 'draft' | 'active' | 'paused' | 'completed' | 'cancelled';

export interface CampaignTargeting {
    cuisineTypes?: string[];
    cities?: string[];
    radiusKm?: number;
}

export interface Campaign {
    id: string;
    advertiserId: string;
    creativeId: string;
    name: string;
    status: CampaignStatus;
    // All monetary values in cents
    budgetCents: number;
    spentCents: number;
    costPerImpressionCents: number;
    targeting: CampaignTargeting;
    startDate: string; // ISO 8601 date
    endDate: string;
    impressionCount: number;
    clickCount: number;
    createdAt: string;
    updatedAt: string;
}
