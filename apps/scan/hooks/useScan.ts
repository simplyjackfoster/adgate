import { useEffect, useState, useCallback, useRef } from 'react';
import { getScanData, postImpression } from '@adgate/api-client';
import type { ScanResponse } from '@adgate/types';

export function useScan(code: string | null) {
    const [data, setData] = useState<ScanResponse | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const fpRef = useRef<string | null>(null);

    useEffect(() => {
        async function initFingerprint() {
            try {
                const signals = [
                    navigator.userAgent,
                    navigator.language,
                    screen.width.toString(),
                    screen.height.toString(),
                    screen.colorDepth.toString(),
                    Intl.DateTimeFormat().resolvedOptions().timeZone,
                    navigator.hardwareConcurrency?.toString() ?? '',
                    navigator.platform ?? '',
                ].join('|');

                const encoded = new TextEncoder().encode(signals);
                const hashBuffer = await crypto.subtle.digest('SHA-256', encoded);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                fpRef.current = hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
            } catch (err) {
                // Fallback if APIs are blocked or fail
                fpRef.current = 'fallback-fp-' + Math.random().toString(36).substr(2, 9);
            }
        }
        initFingerprint();
    }, []);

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

            const deviceFpHash = fpRef.current;
            if (!deviceFpHash) return; // Drop impression if fingerprint isn't ready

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
