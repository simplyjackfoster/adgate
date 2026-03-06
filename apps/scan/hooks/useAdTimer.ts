import { useState, useEffect } from 'react';

export function useAdTimer(durationSeconds: number, onComplete: () => void) {
    const [secondsLeft, setSecondsLeft] = useState(3);
    const [canSkip, setCanSkip] = useState(false);
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        // 3 second skip timer
        const timer = setInterval(() => {
            setSecondsLeft((s) => {
                if (s <= 1) {
                    setCanSkip(true);
                    clearInterval(timer);
                    return 0;
                }
                return s - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        // Progress bar effect from 100 to 0 over durationSeconds
        let animationFrameId: number;
        const startTime = Date.now();
        const durationMs = durationSeconds * 1000;

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const remaining = Math.max(0, 100 - (elapsed / durationMs) * 100);
            setProgress(remaining);

            if (elapsed < durationMs) {
                animationFrameId = requestAnimationFrame(animate);
            } else {
                onComplete();
            }
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [durationSeconds, onComplete]);

    return { secondsLeft, canSkip, progress };
}
