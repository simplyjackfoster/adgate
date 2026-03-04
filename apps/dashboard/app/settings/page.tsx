"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle, Input, Button } from "@adgate/ui";

export default function SettingsPage() {
    const [activeTab, setActiveTab] = React.useState("profile");

    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Settings</h1>
                <p className="text-sm text-gray-500">Manage your restaurant profile and notification preferences.</p>
            </div>

            <div className="flex border-b border-gray-200">
                <button
                    className={`pb-3 text-sm font-medium px-4 border-b-2 transition-colors focus:outline-none ${activeTab === "profile"
                            ? "border-brand-blue text-brand-blue"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    onClick={() => setActiveTab("profile")}
                >
                    Profile
                </button>
                <button
                    className={`pb-3 text-sm font-medium px-4 border-b-2 transition-colors focus:outline-none ${activeTab === "notifications"
                            ? "border-brand-blue text-brand-blue"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    onClick={() => setActiveTab("notifications")}
                >
                    Notifications
                </button>
                <button
                    className={`pb-3 text-sm font-medium px-4 border-b-2 transition-colors focus:outline-none ${activeTab === "billing"
                            ? "border-brand-blue text-brand-blue"
                            : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                        }`}
                    onClick={() => setActiveTab("billing")}
                >
                    Billing
                </button>
            </div>

            {activeTab === "profile" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Restaurant Profile</CardTitle>
                        <p className="text-sm text-gray-500">This information will be displayed to advertisers.</p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-6">
                            <div className="h-20 w-20 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400">
                                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <Button variant="secondary" size="sm">Change Logo</Button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input label="Restaurant Name" defaultValue="Mario's Pizza" />
                            <Input label="Contact Email" defaultValue="hello@mariospizza.com" type="email" />
                        </div>

                        <Input label="Address" defaultValue="123 Main St, New York, NY 10001" />

                        <div className="pt-4 flex justify-end">
                            <Button>Save Changes</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {activeTab === "notifications" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Notification Preferences</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Weekly Summary Email</p>
                                <p className="text-sm text-gray-500">Receive a weekly report of scans and earnings.</p>
                            </div>
                            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-brand-blue">
                                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                            </button>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                            <div>
                                <p className="font-medium text-gray-900">Payout Notifications</p>
                                <p className="text-sm text-gray-500">Get notified when money is transferred to your account.</p>
                            </div>
                            <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-brand-blue">
                                <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                            </button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {activeTab === "billing" && (
                <Card>
                    <CardHeader>
                        <CardTitle>Stripe Connect</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-lg border">
                            <div className="h-10 w-10 bg-brand-blue text-white rounded-md flex items-center justify-center font-bold font-serif shadow-sm">
                                S
                            </div>
                            <div>
                                <p className="font-medium text-gray-900">Connected</p>
                                <p className="text-sm text-gray-500">Your bank account ending in 1234 is connected.</p>
                            </div>
                        </div>
                        <div className="mt-6">
                            <Button variant="secondary">Go to Stripe Dashboard</Button>
                        </div>
                    </CardContent>
                </Card>
            )}

        </div>
    );
}
