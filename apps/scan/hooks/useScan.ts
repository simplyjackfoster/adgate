import { useEffect, useState, useCallback } from 'react';
import { getScanData, postImpression } from '@adgate/api-client';
import type { ScanResponse } from '@adgate/types';

export function useScan(code: string | null) {
    const [data, setData] = useState<ScanResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!code) return;

        let isMounted = true;
        getScanData(code)
            .then((res) => {
                if (isMounted) {
                    setData(res);
                    setIsLoading(false);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.message || 'Failed to load QR code data');
                    setIsLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, [code]);

    const recordImpression = useCallback(
        async (completed: boolean, skippedAtSeconds?: number) => {
            if (!data?.adCreative || !code) return;

            // Generate a stable dummy device hash for proto (in real app, use subtlecrypto or fingerprint.js)
            const deviceFpHash = 'dummy-fp-' + Math.random().toString(36).substr(2, 9);

            try {
                await postImpression({
                    qrCodeId: code, // Using code string as ID for simplicity
                    campaignId: data.adCreative.campaignId,
                    creativeId: data.adCreative.id,
                    deviceFpHash,
                    completed,
                    skippedAtSeconds,
                });
            } catch (err) {
                console.error('Failed to post impression', err);
            }
        },
        [data, code]
    );

    return { data, isLoading, error, recordImpression };
}
