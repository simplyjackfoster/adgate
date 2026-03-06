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

const QrIcon = () => (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
    </svg>
);

function DashboardApp({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useUser();
    const pathname = usePathname();

    const items = [
        { label: "Overview", href: "/", icon: <SidebarItemIcon />, isActive: pathname === "/" },
        { label: "Analytics", href: "/analytics", icon: <ChartIcon />, isActive: pathname === "/analytics" },
        { label: "QR Codes", href: "/qr-codes", icon: <QrIcon />, isActive: pathname === "/qr-codes" },
    ];

    return (
        <ToastProvider>
            <div className="min-h-screen bg-gray-50 flex">
                <Sidebar
                    items={items.map(img => ({ ...img, active: img.isActive }))}
                    user={{
                        name: user?.name || "Loading...",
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
                    <DashboardApp>{children}</DashboardApp>
                </UserProvider>
            </body>
        </html>
    );
}
