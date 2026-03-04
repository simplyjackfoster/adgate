"use client";

import * as React from "react";
import { LogOut, Menu, X } from "lucide-react";
import { cn } from "../lib/utils";

export interface SidebarItem {
    name: string;
    href: string;
    icon: React.ElementType;
    isActive?: boolean;
}

export interface SidebarSection {
    label?: string;
    items: SidebarItem[];
}

export interface NavigationSidebarProps {
    sections: SidebarSection[];
    user: {
        name: string;
        avatarUrl?: string;
    };
    onLogout: () => void;
    brandElement?: React.ReactNode;
}

export function NavigationSidebar({
    sections,
    user,
    onLogout,
    brandElement,
}: NavigationSidebarProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

    React.useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [mobileMenuOpen]);

    const DesktopSidebar = (
        <aside className="hidden h-screen flex-col border-r border-gray-200 bg-white md:flex w-[64px] lg:w-[240px] transition-all duration-300 fixed left-0 top-0 z-[var(--z-sticky)]">
            <div className="flex h-16 items-center justify-center lg:justify-start lg:px-6 border-b border-gray-100">
                {brandElement || (
                    <span className="text-xl font-bold text-brand-blue lg:block hidden">
                        AdGate
                    </span>
                )}
            </div>

            <nav className="flex-1 overflow-y-auto py-4">
                {sections.map((section, idx) => (
                    <div key={idx} className="mb-6 px-3 lg:px-4">
                        {section.label && (
                            <h4 className="mb-2 hidden px-2 text-xs font-semibold uppercase tracking-wider text-gray-400 lg:block">
                                {section.label}
                            </h4>
                        )}
                        <ul className="space-y-1">
                            {section.items.map((item) => (
                                <li key={item.name}>
                                    <a
                                        href={item.href}
                                        className={cn(
                                            "group flex items-center justify-center lg:justify-start rounded-md p-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue",
                                            item.isActive
                                                ? "bg-brand-blue-light text-brand-blue lg:border-l-[4px] lg:border-brand-blue lg:rounded-l-none pl-[6px]"
                                                : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                        )}
                                        title={item.name}
                                    >
                                        <item.icon
                                            className={cn(
                                                "h-5 w-5 flex-shrink-0",
                                                item.isActive ? "text-brand-blue" : "text-gray-400 group-hover:text-gray-500"
                                            )}
                                            aria-hidden="true"
                                        />
                                        <span className="ml-3 hidden lg:block">{item.name}</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </nav>

            <div className="border-t border-gray-200 p-4">
                <div className="flex items-center lg:justify-between justify-center">
                    <div className="flex items-center hidden lg:flex">
                        {user.avatarUrl ? (
                            <img
                                className="h-8 w-8 rounded-full bg-gray-50"
                                src={user.avatarUrl}
                                alt=""
                            />
                        ) : (
                            <div className="h-8 w-8 rounded-full bg-brand-blue text-white flex items-center justify-center text-xs font-semibold">
                                {user.name.charAt(0)}
                            </div>
                        )}
                        <div className="ml-3">
                            <p className="text-sm font-medium text-gray-700 truncate max-w-[120px]">
                                {user.name}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onLogout}
                        className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-gray-100 hover:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                        title="Log out"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </aside>
    );

    const MobileHeader = (
        <div className="sticky top-0 z-[var(--z-sticky)] flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4 md:hidden">
            <div>{brandElement || <span className="text-xl font-bold text-brand-blue">AdGate</span>}</div>
            <button
                onClick={() => setMobileMenuOpen(true)}
                className="text-gray-500 hover:text-gray-900 focus-visible:outline-none focus:ring-2 focus:ring-brand-blue rounded-md p-2"
                aria-label="Open menu"
            >
                <Menu className="h-6 w-6" />
            </button>
        </div>
    );

    const MobileDrawer = (
        <>
            <div
                className={cn(
                    "fixed inset-0 z-[var(--z-overlay)] bg-black/50 backdrop-blur-sm transition-opacity md:hidden",
                    mobileMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setMobileMenuOpen(false)}
                aria-hidden="true"
            />

            {/* Drawer slides up from bottom */}
            <div
                className={cn(
                    "fixed inset-x-0 bottom-0 z-[var(--z-modal)] transform transition-transform duration-300 ease-in-out md:hidden bg-white rounded-t-[var(--radius-xl)] shadow-xl max-h-[85vh] flex flex-col",
                    mobileMenuOpen ? "translate-y-0" : "translate-y-full"
                )}
            >
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">
                    <div className="flex items-center gap-3">
                        {user.avatarUrl ? (
                            <img className="h-10 w-10 rounded-full" src={user.avatarUrl} alt="" />
                        ) : (
                            <div className="h-10 w-10 rounded-full bg-brand-blue text-white flex items-center justify-center font-semibold">
                                {user.name.charAt(0)}
                            </div>
                        )}
                        <span className="font-medium text-gray-900">{user.name}</span>
                    </div>
                    <button
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-6">
                    {sections.map((section, idx) => (
                        <div key={idx} className="mb-8">
                            {section.label && (
                                <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                    {section.label}
                                </h4>
                            )}
                            <ul className="space-y-2 relative">
                                {section.items.map((item) => (
                                    <li key={item.name}>
                                        <a
                                            href={item.href}
                                            className={cn(
                                                "group flex items-center rounded-lg p-3 text-base font-medium transition-colors",
                                                item.isActive
                                                    ? "bg-brand-blue-light text-brand-blue"
                                                    : "text-gray-700 hover:bg-gray-100"
                                            )}
                                        >
                                            <item.icon
                                                className={cn(
                                                    "mr-4 h-6 w-6 flex-shrink-0",
                                                    item.isActive ? "text-brand-blue" : "text-gray-400 group-hover:text-gray-500"
                                                )}
                                            />
                                            {item.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <div className="border-t border-gray-200 p-4">
                    <button
                        onClick={onLogout}
                        className="group flex w-full items-center rounded-lg p-3 text-base font-medium text-error hover:bg-error-bg transition-colors"
                    >
                        <LogOut className="mr-4 h-6 w-6 flex-shrink-0" />
                        Sign out
                    </button>
                </div>
            </div>
        </>
    );

    return (
        <>
            {DesktopSidebar}
            {MobileHeader}
            {MobileDrawer}
        </>
    );
}
