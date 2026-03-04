"use client";

import "./globals.css";
import * as React from "react";
import { Inter } from "next/font/google";
import { NavigationSidebar } from "@adgate/ui";
import { LayoutDashboard, BarChart3, QrCode, DollarSign, Settings } from "lucide-react";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [activePath, setActivePath] = React.useState("/");

    // Note: in a real app, use usePathname() from next/navigation
    // Hardcoded for this demo since we are building single pages without real routing setup
    const sidebarSections = [
        {
            label: "Restaurant",
            items: [
                { name: "Overview", href: "/", icon: LayoutDashboard, isActive: activePath === "/" },
                { name: "Analytics", href: "/analytics", icon: BarChart3, isActive: activePath === "/analytics" },
                { name: "QR Codes", href: "/qr-codes", icon: QrCode, isActive: activePath === "/qr-codes" },
            ],
        },
        {
            label: "Account",
            items: [
                { name: "Earnings", href: "/earnings", icon: DollarSign, isActive: activePath === "/earnings" },
                { name: "Settings", href: "/settings", icon: Settings, isActive: activePath === "/settings" },
            ],
        },
    ];

    const user = {
        name: "Mario's Pizza",
        avatarUrl: "https://i.pravatar.cc/150?u=mario",
    };

    return (
        <html lang="en">
            <body className={inter.className}>
                <div className="min-h-screen bg-gray-50">
                    <NavigationSidebar
                        sections={sidebarSections}
                        user={user}
                        onLogout={() => console.log("Logout clicked")}
                    />
                    {/* Main Content Area */}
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
