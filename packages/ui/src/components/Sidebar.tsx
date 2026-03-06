import * as React from 'react';
import { cn } from '../utils';
import { NavItem } from '../types';

export interface SidebarProps {
    items: NavItem[];
    user: { name: string; email: string; avatarUrl?: string };
    onLogout: () => void;
    className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ items, user, onLogout, className }) => {
    const [isMobileOpen, setIsMobileOpen] = React.useState(false);

    return (
        <>
            {/* Mobile Hamburger Header (Rendered in Layout usually, but included here for completeness if used standalone) */}
            <div className="md:hidden flex items-center justify-between bg-white border-b border-gray-200 p-4 sticky top-0 z-[1000]">
                <div className="font-bold text-xl text-[#0F4C81]">AdGate</div>
                <button
                    onClick={() => setIsMobileOpen(true)}
                    className="p-2 -mr-2 text-gray-500 hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#0F4C81] min-h-[44px] min-w-[44px]"
                >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Mobile Drawer Overlay */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 z-[1100] bg-black/50 md:hidden"
                    onClick={() => setIsMobileOpen(false)}
                />
            )}

            {/* Sidebar Navigation */}
            <aside
                className={cn(
                    'fixed inset-y-0 left-0 z-[1200] flex flex-col bg-white border-r border-gray-200 transition-transform duration-300 md:translate-x-0',
                    'w-64 md:w-64 lg:w-64', // Standard width
                    // On tablet (768px-1024px), you might want to collapse to 64px, controlled largely by parent layout classes or media queries in a real app.
                    // For simplicity, we just implement the toggle drawer for mobile.
                    isMobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
                    className
                )}
            >
                <div className="p-6 flex items-center justify-between hidden md:flex">
                    <div className="font-bold text-2xl text-[#0F4C81]">AdGate</div>
                </div>

                {/* Mobile close button */}
                <div className="p-4 flex items-center justify-end md:hidden">
                    <button
                        onClick={() => setIsMobileOpen(false)}
                        className="p-2 text-gray-500 hover:text-gray-900 focus:outline-none min-h-[44px] min-w-[44px]"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
                    {items.map((item) => {
                        // Very simple active check placeholder structure. 
                        // In Next.js, use router.pathname === item.href
                        const isActive = false; // Replace with real router logic

                        return (
                            <a
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    'group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors min-h-[44px]',
                                    isActive
                                        ? 'bg-[#e8f1fb] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                                        : 'text-gray-600 hover:bg-gray-100 border-l-4 border-transparent'
                                )}
                            >
                                <div className={cn('mr-3 flex-shrink-0', isActive ? 'text-[#0F4C81]' : 'text-gray-400 group-hover:text-gray-500')}>
                                    {item.icon}
                                </div>
                                {item.label}
                                {item.badge !== undefined && (
                                    <span className="ml-auto inline-block py-0.5 px-2.5 leading-none text-center whitespace-nowrap align-baseline font-bold bg-[#E94560] text-white rounded-full text-xs">
                                        {item.badge}
                                    </span>
                                )}
                            </a>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            {user.avatarUrl ? (
                                <img className="h-10 w-10 rounded-full" src={user.avatarUrl} alt="" />
                            ) : (
                                <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 font-medium">
                                    {user.name.charAt(0)}
                                </div>
                            )}
                        </div>
                        <div className="ml-3 truncate">
                            <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                            <p className="text-xs text-gray-500 truncate">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={onLogout}
                        className="mt-4 w-full flex items-center justify-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none min-h-[44px]"
                    >
                        Sign out
                    </button>
                </div>
            </aside>
        </>
    );
};
