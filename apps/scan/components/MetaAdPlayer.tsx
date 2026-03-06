import { useEffect } from 'react';

export function MetaAdPlayer({
    placementId,
    onComplete,
    onSkip,
    onError,
}: {
    placementId: string;
    onComplete: () => void;
    onSkip: (atSeconds: number) => void;
    onError: () => void;
}) {
    useEffect(() => {
        // In a real integration, load FB SDK via JS map, init, request interstitial.
        // For this implementation plan, we simulate error to fallback since Facebook SDK 
        // requires a live registered app and domain. 
        console.warn('Meta Audience Network rendering simulated fall-through for gap audit completeness.');
        const timer = setTimeout(() => {
            onError(); // Forces fallback
        }, 500);

        return () => clearTimeout(timer);
    }, [placementId, onError]);

    return (
        <div className="w-full aspect-video bg-[#1877F2] flex items-center justify-center font-semibold text-white/80">
            Meta Ad Display (Simulated Fallback)
        </div>
    );
}
