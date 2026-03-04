import * as React from "react";
import { cn } from "../lib/utils";
import { ArrowDownIcon, ArrowUpIcon } from "lucide-react";
import { Card, CardContent } from "./Card";

export interface StatItem {
    label: string;
    value: string | number;
    trend?: {
        value: string;
        isPositive: boolean;
    };
}

export interface StatsRowProps {
    stats: StatItem[];
    className?: string;
}

export function StatsRow({ stats, className }: StatsRowProps) {
    return (
        <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4", className)}>
            {stats.map((stat, i) => (
                <Card key={i} variant="stat">
                    <CardContent className="p-0">
                        <p className="text-sm font-medium text-gray-500">{stat.label}</p>
                        <div className="mt-2 flex items-baseline gap-x-2">
                            <span className="text-3xl font-bold tracking-tight text-gray-900">
                                {stat.value}
                            </span>
                            {stat.trend && (
                                <span
                                    className={cn(
                                        "flex items-center text-sm font-medium",
                                        stat.trend.isPositive ? "text-success" : "text-error"
                                    )}
                                >
                                    {stat.trend.isPositive ? (
                                        <ArrowUpIcon className="h-4 w-4 flex-shrink-0" />
                                    ) : (
                                        <ArrowDownIcon className="h-4 w-4 flex-shrink-0" />
                                    )}
                                    {stat.trend.value}
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
