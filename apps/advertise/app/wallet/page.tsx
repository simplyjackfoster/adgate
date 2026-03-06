"use client";

import * as React from "react";
import { Button, Card, CardTitle, CardContent, Input, useToast } from "@adgate/ui";
import { getWallet, topupWallet } from "@adgate/api-client";
import { useUser } from "@auth0/nextjs-auth0/client";

export default function WalletPage() {
    const { user } = useUser();
    const { toast } = useToast();
    const [wallet, setWallet] = React.useState<any>(null);
    const [amount, setAmount] = React.useState(100);
    const [processing, setProcessing] = React.useState(false);

    React.useEffect(() => {
        if (user) {
            getWallet().then(setWallet).catch(() => { });
        }
    }, [user]);

    const handleTopup = async (e: React.FormEvent) => {
        e.preventDefault();
        setProcessing(true);
        try {
            const { clientSecret } = await topupWallet(amount * 100);
            // In a real app we'd load Stripe Elements and confirm payment here.
            // For now, we simulate success since Stripe Elements isn't configured in UI.
            toast.success("Payment initiated successfully! (Simulated)");
            setWallet((prev: any) => ({ ...prev, balance_cents: prev.balance_cents + amount * 100 }));
        } catch (error: any) {
            toast.error(error.message || "Failed to initiate payment");
        } finally {
            setProcessing(false);
        }
    };

    return (
        <div className="space-y-6 max-w-2xl">
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Wallet</h1>
                <p className="text-sm text-gray-500">Manage your ad spend balance.</p>
            </div>

            <Card>
                <CardContent className="p-6">
                    <CardTitle className="mb-2">Current Balance</CardTitle>
                    <div className="text-4xl font-bold text-gray-900 mb-6">
                        ${((wallet?.balance_cents || 0) / 100).toFixed(2)}
                    </div>

                    <div className="border-t border-gray-200 pt-6">
                        <CardTitle className="mb-4">Top Up Balance</CardTitle>
                        <form onSubmit={handleTopup} className="space-y-4">
                            <div>
                                <Input
                                    label="Amount to Add ($)"
                                    type="number"
                                    min="50"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    required
                                    hint="Minimum top-up is $50.00"
                                />
                            </div>
                            <Button type="submit" variant="primary" isLoading={processing}>
                                Proceed to Payment (${amount.toFixed(2)})
                            </Button>
                        </form>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
