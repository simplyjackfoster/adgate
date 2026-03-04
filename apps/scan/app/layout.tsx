import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "AdGate | Scan to View Menu",
    description: "Scan. Watch. Enjoy.",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className="font-sans antialiased text-gray-900 bg-white">{children}</body>
        </html>
    );
}
