import { useEffect } from 'react';

export function AmazonAdPlayer({
    publisherId,
    adSlotId,
    onComplete,
    onSkip,
    onError,
}: {
    publisherId: string;
    adSlotId: string;
    onComplete: () => void;
    onSkip: (atSeconds: number) => void;
    onError: () => void;
}) {
    useEffect(() => {
        // Amazon TAM simulation fall-through
        console.warn('Amazon Publisher Services rendering simulated fall-through.');
        const timer = setTimeout(() => {
            onError(); // Forces fallback
        }, 500);

        return () => clearTimeout(timer);
    }, [publisherId, adSlotId, onError]);

    return (
        <div className="w-full aspect-video bg-[#FF9900] flex items-center justify-center font-semibold text-white/90">
            Amazon Ad Display (Simulated Fallback)
        </div>
    );
}
