"use client";

import * as React from "react";
import { Loader2 } from "lucide-react";
import Image from "next/image";

// In a real app we would use Next.js dynamic routing /app/[qrCode]/page.tsx
// But for MVP testing the spec says "Building surface 1 QR Scan Page"
// So we'll build it on the home page for simple testing first.

export default function ScanPage() {
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        // Simulate initial API fetch delay
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4">
                <div className="mb-6 h-16 w-48 rounded-lg bg-gray-100 flex items-center justify-center text-xl font-bold text-brand-blue">
                    AdGate
                </div>
                <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
                <p className="mt-4 text-sm font-medium text-gray-500 text-center animate-pulse">
                    Connecting you to your menu...
                </p>
            </div>
        );
    }

    return <AdInterstitial />;
}

function AdInterstitial() {
    const [canSkip, setCanSkip] = React.useState(false);
    const [timeLeft, setTimeLeft] = React.useState(10); // Example 10s ad
    const [isMuted, setIsMuted] = React.useState(true);
    const [skipped, setSkipped] = React.useState(false);

    React.useEffect(() => {
        // Enable skip after 3 seconds
        const skipTimer = setTimeout(() => {
            setCanSkip(true);
        }, 3000);
        return () => clearTimeout(skipTimer);
    }, []);

    React.useEffect(() => {
        // Countdown remaining time
        if (timeLeft > 0 && !skipped) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
            return () => clearInterval(timer);
        } else if (timeLeft === 0 && !skipped) {
            handleSkip();
        }
    }, [timeLeft, skipped]);

    const handleSkip = () => {
        setSkipped(true);
        // In real app, redirect to menu URL
        window.location.href = "https://example-menu.com";
    };

    if (skipped) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-white p-4">
                <Loader2 className="h-8 w-8 animate-spin text-brand-blue" />
                <p className="mt-4 text-sm font-medium text-gray-500">Redirecting to menu...</p>
            </div>
        );
    }

    const progressPercentage = ((10 - timeLeft) / 10) * 100;

    return (
        <div className="flex flex-col min-h-screen bg-black w-full max-w-[500px] mx-auto relative overflow-hidden text-white">
            {/* Header Bar */}
            <div className="absolute top-0 left-0 right-0 z-10 flex h-14 items-center justify-between px-4 bg-gradient-to-b from-black/80 to-transparent">
                <div className="text-lg font-bold">AdGate</div>
                <button
                    className="flex h-10 w-24 items-center justify-center rounded-full bg-white/20 text-sm font-medium backdrop-blur-md transition-colors disabled:opacity-50"
                    onClick={handleSkip}
                    disabled={!canSkip}
                    aria-label={canSkip ? "Skip Ad" : `Skip in ${Math.max(0, timeLeft - 7)}s`}
                >
                    {canSkip ? "Skip Ad" : `Skip: ${Math.max(0, timeLeft - 7)}s`}
                </button>
            </div>

            {/* Video Area (Placeholder) */}
            <div className="relative flex-1 flex flex-col justify-center bg-gray-900 group">
                <video
                    className="h-auto w-full max-h-[70vh] object-contain"
                    autoPlay
                    muted={isMuted}
                    playsInline
                    loop
                    onClick={() => setIsMuted(!isMuted)}
                >
                    {/* Using a placeholder video URL since we don't have a real asset */}
                    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Unmute prompt */}
                {isMuted && (
                    <div className="absolute bottom-4 left-4 rounded-full bg-black/50 px-3 py-1 text-xs backdrop-blur-md pointer-events-none transition-opacity group-hover:opacity-0">
                        Tap to unmute
                    </div>
                )}
            </div>

            {/* Progress Bar Container */}
            <div className="h-1 w-full bg-gray-800">
                <div
                    className="h-full bg-brand-blue transition-all duration-1000 ease-linear"
                    style={{ width: `${progressPercentage}%` }}
                />
            </div>

            {/* Bottom Meta Card */}
            <div className="absolute bottom-6 left-4 right-4 z-10 rounded-xl bg-white/10 p-4 backdrop-blur-lg">
                <div className="flex items-start gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-lg bg-white p-1">
                        <svg viewBox="0 0 24 24" fill="none" className="h-full w-full text-brand-blue" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                    </div>
                    <div className="flex-1">
                        <h3 className="font-semibold text-white truncate">Local Business Special</h3>
                        <p className="mt-1 text-xs text-gray-300">Tap to learn more &rarr;</p>
                    </div>
                    <div className="text-right text-xs text-gray-400 font-mono mt-1">
                        0:{timeLeft.toString().padStart(2, '0')}
                    </div>
                </div>
            </div>

            {!canSkip && timeLeft > 0 && (
                <div className="absolute bottom-1 right-4 text-[10px] text-gray-500">
                    Ad ends in 0:{timeLeft.toString().padStart(2, '0')}
                </div>
            )}
        </div>
    );
}
