"use client";

import "./globals.css";
import * as React from "react";
import { Sidebar } from "@adgate/ui";
import { usePathname } from "next/navigation";
import { UserProvider, useUser } from "@auth0/nextjs-auth0/client";
import { ToastProvider } from "@adgate/ui";

const SidebarItemIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
    </svg>
);

const ChartIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
);

const MediaIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const TargetIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
    </svg>
);

const WalletIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
);

function AdvertiserApp({ children }: { children: React.ReactNode }) {
    const { user } = useUser();
    const pathname = usePathname();

    const items = [
        { label: "Overview", href: "/", icon: <SidebarItemIcon />, isActive: pathname === "/" },
        { label: "Campaigns", href: "/campaigns", icon: <TargetIcon />, isActive: pathname?.startsWith("/campaigns") },
        { label: "Creatives", href: "/creatives", icon: <MediaIcon />, isActive: pathname === "/creatives" },
        { label: "Wallet", href: "/wallet", icon: <WalletIcon />, isActive: pathname === "/wallet" },
        { label: "Reports", href: "/reports", icon: <ChartIcon />, isActive: pathname === "/reports" },
    ];

    return (
        <ToastProvider>
            <div className="min-h-screen bg-gray-50 flex">
                <Sidebar
                    items={items.map(img => ({ ...img, active: img.isActive }))}
                    user={{
                        name: user?.name || "Advertiser",
                        email: user?.email || "",
                        avatarUrl: user?.picture || undefined
                    }}
                    onLogout={() => window.location.assign("/api/auth/logout")}
                />
                <main className="flex-1 overflow-y-auto md:ml-64 focus:outline-none">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8">
                        {children}
                    </div>
                </main>
            </div>
        </ToastProvider>
    );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body className="font-sans antialiased text-gray-900 bg-gray-50">
                <UserProvider>
                    <AdvertiserApp>{children}</AdvertiserApp>
                </UserProvider>
            </body>
        </html>
    );
}
