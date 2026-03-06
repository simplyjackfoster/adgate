export const NETWORK_ESTIMATED_CPM_CENTS = {
    adgate: 700,    // $7.00 — exact, not estimated
    google: 1100,   // $11.00 — midpoint of $8–15 range
    meta: 600,    // $6.00 — midpoint of $4–8 range
    amazon: 500,    // $5.00 — midpoint of $3–7 range
} as const;

export const NETWORK_CPM_RANGES = {
    google: { min: 800, max: 1500, display: '$8–15 CPM' },
    meta: { min: 400, max: 800, display: '$4–8 CPM' },
    amazon: { min: 300, max: 700, display: '$3–7 CPM' },
} as const;

export const REVENUE_SHARE_RESTAURANT = 0.30; // 30%
