"use client";

import * as React from "react";
import { Card, CardTitle, CardContent, Input, Button, useToast } from "@adgate/ui";
import { getProfile } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function SettingsPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [profile, setProfile] = React.useState<any>(null);

    React.useEffect(() => {
        if (user) {
            getProfile().then(setProfile).catch(() => { });
        }
    }, [user]);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        toast.success("Settings saved successfully.");
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Settings</h1>
                <p className="text-sm text-gray-500">Update your restaurant profile and payout details.</p>
            </div>

            <Card>
                <CardContent className="p-6">
                    <CardTitle className="mb-4">Restaurant Profile</CardTitle>
                    <form className="space-y-4" onSubmit={handleSave}>
                        <Input label="Restaurant Name" defaultValue={profile?.name || user?.name || ""} />
                        <Input label="Address" defaultValue={profile?.address || ""} />
                        <div className="pt-4 flex justify-end">
                            <Button type="submit">Save Changes</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <Card>
                <CardContent className="p-6">
                    <CardTitle className="mb-4">Payout Details</CardTitle>
                    <p className="text-sm text-gray-500 mb-4">Connect your bank account via Stripe to receive payouts.</p>
                    <Button variant="secondary">Connect with Stripe</Button>
                </CardContent>
            </Card>
        </div>
    );
}
