"use client";

import "./globals.css";
import * as React from "react";
import { Inter } from "next/font/google";
import { NavigationSidebar } from "@adgate/ui";
import { LayoutDashboard, Megaphone, Image as ImageIcon, Wallet, PieChart, Settings } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [activePath, setActivePath] = React.useState("/");

    const sidebarSections = [
        {
            label: "Campaigns",
            items: [
                { name: "Dashboard", href: "/", icon: LayoutDashboard, isActive: activePath === "/" },
                { name: "Campaigns", href: "/campaigns", icon: Megaphone, isActive: activePath === "/campaigns" },
                { name: "Creatives", href: "/creatives", icon: ImageIcon, isActive: activePath === "/creatives" },
            ],
        },
        {
            label: "Billing & Reports",
            items: [
                { name: "Wallet", href: "/wallet", icon: Wallet, isActive: activePath === "/wallet" },
                { name: "Reports", href: "/reports", icon: PieChart, isActive: activePath === "/reports" },
            ],
        },
        {
            label: "Account",
            items: [
                { name: "Settings", href: "/settings", icon: Settings, isActive: activePath === "/settings" },
            ],
        },
    ];

    const user = {
        name: "Acme Corp",
        avatarUrl: "https://i.pravatar.cc/150?u=acme",
    };

    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="min-h-screen bg-gray-50">
                    <NavigationSidebar
                        sections={sidebarSections}
                        user={user}
                        onLogout={() => console.log("Logout clicked")}
                        brandElement={<span className="text-xl font-bold text-brand-accent px-6">AdGate Ads</span>}
                    />
                    <main className="md:pl-[64px] lg:pl-[240px] flex-1 pb-10 transition-all duration-300">
                        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
                            {children}
                        </div>
                    </main>
                </div>
            </body>
        </html>
    );
}
