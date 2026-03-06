import { useEffect, useRef } from 'react';

const IMA_SDK_URL = 'https://imasdk.googleapis.com/js/sdkloader/ima3.js';

export function GoogleIMAPlayer({
    adTagUrl,
    onComplete,
    onSkip,
    onError,
}: {
    adTagUrl: string;
    onComplete: () => void;
    onSkip: (atSeconds: number) => void;
    onError: () => void;
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        let adsManager: any = null;
        let adsLoader: any = null;
        let adDisplayContainer: any = null;

        const initIMA = () => {
            if (!window.google || !window.google.ima || !containerRef.current || !videoRef.current) {
                return onError();
            }

            try {
                adDisplayContainer = new window.google.ima.AdDisplayContainer(containerRef.current, videoRef.current);
                adDisplayContainer.initialize();

                adsLoader = new window.google.ima.AdsLoader(adDisplayContainer);

                adsLoader.addEventListener(
                    window.google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED,
                    (adsManagerLoadedEvent: any) => {
                        const adsRenderingSettings = new window.google.ima.AdsRenderingSettings();
                        adsRenderingSettings.restoreCustomPlaybackStateOnAdBreakComplete = true;

                        adsManager = adsManagerLoadedEvent.getAdsManager(videoRef.current!, adsRenderingSettings);

                        adsManager.addEventListener(window.google.ima.AdErrorEvent.Type.AD_ERROR, onError);
                        adsManager.addEventListener(window.google.ima.AdEvent.Type.COMPLETE, onComplete);
                        adsManager.addEventListener(window.google.ima.AdEvent.Type.SKIPPED, () => onSkip(3)); // IMA handles skips internally, mock 3s

                        try {
                            adsManager.init(containerRef.current!.clientWidth, containerRef.current!.clientHeight, window.google.ima.ViewMode.NORMAL);
                            adsManager.start();
                        } catch (adError) {
                            onError();
                        }
                    },
                    false
                );

                adsLoader.addEventListener(window.google.ima.AdErrorEvent.Type.AD_ERROR, onError, false);

                const adsRequest = new window.google.ima.AdsRequest();
                adsRequest.adTagUrl = adTagUrl || 'https://pubads.g.doubleclick.net/gampad/ads?iu=/21775744923/external/single_ad_samples&sz=640x480&cust_params=sample_ct%3Dlinear&ciu_szs=300x250%2C728x90&gdfp_req=1&output=vast&unviewed_position_start=1&env=vp&impl=s&correlator=';
                adsRequest.linearAdSlotWidth = containerRef.current.clientWidth;
                adsRequest.linearAdSlotHeight = containerRef.current.clientHeight;
                adsRequest.nonLinearAdSlotWidth = containerRef.current.clientWidth;
                adsRequest.nonLinearAdSlotHeight = containerRef.current.clientHeight;

                adsLoader.requestAds(adsRequest);
            } catch (err) {
                onError();
            }
        };

        if (!(window as any).google?.ima) {
            const script = document.createElement('script');
            script.src = IMA_SDK_URL;
            script.async = true;
            script.onload = initIMA;
            script.onerror = onError;
            document.body.appendChild(script);
        } else {
            initIMA();
        }

        return () => {
            if (adsManager) adsManager.destroy();
            if (adsLoader) adsLoader.destroy();
            if (adDisplayContainer) adDisplayContainer.destroy();
        };
    }, [adTagUrl, onComplete, onError, onSkip]);

    return (
        <div className="relative w-full aspect-video bg-black flex items-center justify-center">
            <video ref={videoRef} className="absolute inset-0 w-full h-full" playsInline muted autoPlay />
            <div ref={containerRef} className="absolute inset-0 w-full h-full" />
        </div>
    );
}
