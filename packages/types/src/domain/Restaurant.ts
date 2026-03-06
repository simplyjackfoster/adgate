export type RestaurantStatus = 'active' | 'inactive' | 'suspended';

export interface Restaurant {
    id: string;
    auth0UserId: string;
    name: string;
    slug: string;
    email: string;
    phone?: string;
    logoUrl?: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    cuisineType?: string;
    status: RestaurantStatus;
    createdAt: string; // ISO 8601
    updatedAt: string;
}

export interface QRCode {
    id: string;
    restaurantId: string;
    label: string; // e.g. "Table 4", "Counter", "Takeaway"
    code: string;  // unique slug used in the scan URL
    status: 'active' | 'inactive';
    createdAt: string;
    updatedAt: string;
}
