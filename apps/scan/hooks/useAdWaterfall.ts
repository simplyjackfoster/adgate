import { useState, useCallback } from 'react';
import type { ProgrammaticConfig } from '@adgate/types';

export function useAdWaterfall(config: ProgrammaticConfig | null) {
    const [currentSource, setCurrentSource] = useState<'google' | 'meta' | 'amazon' | null>(config?.source ?? null);

    const handleError = useCallback(() => {
        console.warn(`Ad network ${currentSource} returned no fill or error — falling through.`);
        setCurrentSource(null); // falls through to menu redirect inside AdInterstitial
    }, [currentSource]);

    return { currentSource, handleError };
}
