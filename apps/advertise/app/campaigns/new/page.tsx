"use client";

import * as React from "react";
import { Card, CardHeader, CardTitle, CardContent, Input, Button, Badge, Skeleton } from "@adgate/ui";
import { Check, ChevronRight, MapPin, UploadCloud, Play } from "lucide-react";

export default function CampaignBuilderPage() {
    const [step, setStep] = React.useState(1);
    const totalSteps = 4;

    const nextStep = () => setStep(Math.min(totalSteps, step + 1));
    const prevStep = () => setStep(Math.max(1, step - 1));

    const [targetingCategories, setTargetingCategories] = React.useState<string[]>([]);
    const toggleCategory = (cat: string) => {
        setTargetingCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    return (
        <div className="mx-auto max-w-4xl space-y-8">
            <div>
                <h1 className="text-2xl font-bold tracking-tight text-gray-900">Create New Campaign</h1>
                <p className="text-sm text-gray-500">Reach captive local audiences through restaurant menus.</p>
            </div>

            {/* Progress Indicator */}
            <div className="relative">
                <div className="absolute left-0 top-1/2 -mt-px w-full h-0.5 bg-gray-200" aria-hidden="true"></div>
                <ul className="relative flex justify-between w-full">
                    {[1, 2, 3, 4].map((s) => (
                        <li key={s} className="relative text-center">
                            <div
                                className={`flex h-8 w-8 items-center justify-center rounded-full border-2 bg-white ${s < step
                                        ? "border-brand-blue bg-brand-blue"
                                        : s === step
                                            ? "border-brand-blue text-brand-blue font-bold"
                                            : "border-gray-300 text-gray-400"
                                    }`}
                            >
                                {s < step ? <Check className="h-4 w-4 text-white" /> : <span>{s}</span>}
                            </div>
                            <span className={`absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium ${s <= step ? "text-brand-blue" : "text-gray-400"
                                }`}>
                                {s === 1 && "Basic Info"}
                                {s === 2 && "Targeting"}
                                {s === 3 && "Creative"}
                                {s === 4 && "Review"}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Wizard Content container */}
            <div className="mt-12">
                <Card className="shadow-lg border-0 ring-1 ring-gray-900/5">
                    <CardContent className="p-8">

                        {/* STEP 1: Basic Info */}
                        {step === 1 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">Campaign Details</h2>
                                    <p className="text-sm text-gray-500 mb-6">Start by naming your campaign and setting a budget.</p>
                                </div>

                                <Input label="Campaign Name" placeholder="e.g. Summer Special 2026" />

                                <div className="grid grid-cols-2 gap-4">
                                    <Input label="Start Date" type="date" />
                                    <Input label="End Date" type="date" />
                                </div>

                                <div className="relative">
                                    <Input label="Total Budget" type="number" placeholder="500.00" />
                                    <div className="absolute inset-y-0 left-0 pl-3 pt-7 flex items-center pointer-events-none">
                                        <span className="text-gray-500 sm:text-sm">$</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 2: Targeting */}
                        {step === 2 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">Audience Targeting</h2>
                                    <p className="text-sm text-gray-500 mb-6">Define the geography and types of restaurants to show your ad in.</p>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-sm font-medium text-gray-900">Location Targeting</h3>
                                    {/* Fake Google Maps Component */}
                                    <div className="border border-gray-200 rounded-lg overflow-hidden relative">
                                        <div className="absolute top-4 left-4 z-10 w-64 shadow-md rounded-md bg-white">
                                            <Input placeholder="Enter a city or zip..." className="border-0 ring-0 focus-visible:ring-0" />
                                        </div>
                                        <div className="h-[250px] w-full bg-cover bg-center flex items-center justify-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+York,NY&zoom=11&size=600x300&maptype=roadmap&key=API_KEY&style=feature:all|element:labels|visibility:off')]">
                                            <div className="w-32 h-32 rounded-full border-2 border-brand-accent bg-brand-accent/20 flex items-center justify-center">
                                                <MapPin className="text-brand-accent animate-bounce" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between items-center text-sm">
                                        <span className="text-gray-500">Radius: <strong>5 km</strong></span>
                                        <span className="text-brand-blue font-medium bg-brand-blue-light px-2 py-1 rounded">~240 Restaurants</span>
                                    </div>
                                </div>

                                <div className="space-y-3 pt-4 border-t border-gray-100">
                                    <h3 className="text-sm font-medium text-gray-900">Category Targeting</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {["Fine Dining", "Casual Dining", "Fast Casual", "Café", "Bar / Pub", "Food Truck"].map((cat) => (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => toggleCategory(cat)}
                                                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors border ${targetingCategories.includes(cat)
                                                        ? "bg-brand-blue text-white border-brand-blue"
                                                        : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* STEP 3: Creative */}
                        {step === 3 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">Ad Creative</h2>
                                    <p className="text-sm text-gray-500 mb-6">Upload an engaging MP4 video and define your Calls to Action.</p>
                                </div>

                                {/* Upload Area */}
                                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors cursor-pointer ring-offset-2 focus-within:ring-2 focus-within:ring-brand-blue">
                                    <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />
                                    <h3 className="text-sm font-medium text-gray-900">Click to upload or drag and drop</h3>
                                    <p className="text-xs text-gray-500 mt-1">MP4, max 10s, max 50MB</p>
                                    <input type="file" className="sr-only" accept="video/mp4" />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input label="Headline" placeholder="Exclusive Local Offer" maxLength={60} />
                                    <Input label="Call to Action (CTA) Button" placeholder="Visit Website" />
                                </div>

                                <Input label="Destination URL" placeholder="https://your-website.com/offer" type="url" />

                            </div>
                        )}

                        {/* STEP 4: Review */}
                        {step === 4 && (
                            <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">Review & Launch</h2>
                                    <p className="text-sm text-gray-500 mb-6">Please confirm campaign details before launching.</p>
                                </div>

                                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                                    <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Campaign Name</p>
                                            <p className="mt-1 font-medium text-gray-900">Summer Special 2026</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Budget</p>
                                            <p className="mt-1 font-medium text-gray-900">$500.00</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Targeting</p>
                                            <p className="mt-1 font-medium text-gray-900">5km radius · 3 categories</p>
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 uppercase font-semibold">Schedule</p>
                                            <p className="mt-1 font-medium text-gray-900">Jul 1, 2026 - Jul 31, 2026</p>
                                        </div>
                                    </div>

                                    <div className="mt-6 pt-6 border-t border-gray-200">
                                        <p className="text-xs text-gray-500 uppercase font-semibold mb-2">Estimated Results</p>
                                        <div className="flex items-center gap-6">
                                            <div>
                                                <p className="text-3xl font-bold text-brand-blue">~64k</p>
                                                <p className="text-xs text-gray-500">Impressions</p>
                                            </div>
                                            <div>
                                                <p className="text-3xl font-bold text-success">~4.2%</p>
                                                <p className="text-xs text-gray-500">Avg CTR</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-warning-bg border border-warning/20 rounded-lg p-4 flex gap-3">
                                    <span className="text-warning text-xl">⚠️</span>
                                    <div>
                                        <p className="text-sm font-semibold text-warning">Insufficient Balance</p>
                                        <p className="text-xs text-gray-700 mt-1">Your wallet balance ($340.50) is lower than the campaign budget ($500.00). Please top up before launching.</p>
                                    </div>
                                </div>

                            </div>
                        )}

                        {/* Wizard Navigation Footer */}
                        <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                            <Button variant="ghost" onClick={prevStep} disabled={step === 1}>
                                Back
                            </Button>
                            {step < totalSteps ? (
                                <Button onClick={nextStep}>
                                    Continue
                                    <ChevronRight className="ml-2 h-4 w-4" />
                                </Button>
                            ) : (
                                <div className="flex gap-3">
                                    <Button variant="secondary">Top-up Wallet</Button>
                                    <Button disabled>Launch Campaign</Button>
                                </div>
                            )}
                        </div>

                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
