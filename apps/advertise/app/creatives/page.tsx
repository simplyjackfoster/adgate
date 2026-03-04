"use client";

import * as React from "react";
import { Button, Card, CardContent, Badge } from "@adgate/ui";
import { Upload, Play, Clock, MoreVertical } from "lucide-react";

export default function CreativesLibraryPage() {
    const creatives = [
        { id: "1", name: "Summer Sale 10s Promo", duration: "0:10", type: "MP4", size: "12MB", status: "Active", thumbnail: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400" },
        { id: "2", name: "Happy Hour Special", duration: "0:15", type: "MP4", size: "18MB", status: "Active", thumbnail: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=400" },
        { id: "3", name: "Holiday Campaign '25", duration: "0:06", type: "MP4", size: "8MB", status: "Archived", thumbnail: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=400" },
        { id: "4", name: "Brand Intro V2", duration: "0:12", type: "MP4", size: "15MB", status: "Active", thumbnail: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=400" },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-gray-900">Creatives Library</h1>
                    <p className="text-sm text-gray-500">Manage your uploaded video and image assets for campaigns.</p>
                </div>
                <Button>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload Creative
                </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {creatives.map((creative) => (
                    <Card key={creative.id} className="overflow-hidden group hover:shadow-md transition-shadow">
                        <div className="relative aspect-video w-full bg-gray-900">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={creative.thumbnail} alt={creative.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 transition-opacity backdrop-blur-[2px] cursor-pointer">
                                <div className="bg-white/20 p-3 rounded-full backdrop-blur-md">
                                    <Play className="h-8 w-8 text-white fill-white" />
                                </div>
                            </div>
                            <div className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] font-medium px-1.5 py-0.5 rounded flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {creative.duration}
                            </div>
                        </div>
                        <CardContent className="p-4">
                            <div className="flex justify-between items-start gap-2">
                                <div>
                                    <h3 className="font-semibold text-gray-900 text-sm line-clamp-1 truncate" title={creative.name}>
                                        {creative.name}
                                    </h3>
                                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500">
                                        <span>{creative.type}</span>
                                        <span>&bull;</span>
                                        <span>{creative.size}</span>
                                    </div>
                                </div>
                                <button className="text-gray-400 hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded">
                                    <MoreVertical className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="mt-3">
                                <Badge variant={creative.status === "Active" ? "success" : "neutral"} size="sm">
                                    {creative.status}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
