import * as React from 'react';
import { useAdTimer } from '../hooks/useAdTimer';
import { ProgressBar } from './ProgressBar';
import type { ScanResponse, ProgrammaticConfig } from '@adgate/types';
import { useAdWaterfall } from '../hooks/useAdWaterfall';
import { GoogleIMAPlayer } from './GoogleIMAPlayer';
import { MetaAdPlayer } from './MetaAdPlayer';
import { AmazonAdPlayer } from './AmazonAdPlayer';

interface AdInterstitialProps {
    creative: ScanResponse['adCreative'];
    programmaticConfig: ProgrammaticConfig | null;
    restaurant: ScanResponse['restaurant'];
    onComplete: () => void;
    onSkip: (skippedAtSeconds: number) => void;
}

export const AdInterstitial = ({ creative, programmaticConfig, restaurant, onComplete, onSkip }: AdInterstitialProps) => {
    // If we have a native creative, show it via useAdTimer.
    // If programmatic, duration comes from the player component itself.
    const isNative = !!creative;
    const adDuration = isNative ? creative.durationSeconds : 15; // default 15s for programmatic UI states if needed

    // For native ad, handle timer
    const { secondsLeft, canSkip, progress } = useAdTimer(isNative ? adDuration : 0, onComplete);

    // For programmatic waterfall
    const { currentSource, handleError } = useAdWaterfall(programmaticConfig);

    // If programmatic falls through and we have no native, just fire onComplete immediately
    React.useEffect(() => {
        if (!isNative && currentSource === null) {
            onComplete();
        }
    }, [isNative, currentSource, onComplete]);

    const handleSkipNative = () => {
        if (canSkip) {
            const skippedAtSeconds = adDuration - Math.floor((progress / 100) * adDuration);
            onSkip(skippedAtSeconds);
        }
    };

    if (!isNative && currentSource === null) {
        // Fallthrough state (redirects automatically via effect)
        return null;
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-900 text-white font-sans">
            <div className="sticky top-0 z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
                <div className="font-bold text-xl tracking-tight">AdGate</div>
                {isNative && (
                    <button
                        onClick={handleSkipNative}
                        disabled={!canSkip}
                        className={`px-4 py-2 rounded-full font-medium transition-all min-h-[44px] ${canSkip
                            ? 'bg-white/20 hover:bg-white/30 text-white'
                            : 'bg-white/10 text-white/50 cursor-not-allowed'
                            }`}
                    >
                        {canSkip ? 'Skip ad' : `Skip in ${secondsLeft}s`}
                    </button>
                )}
            </div>

            <div className="flex-1 flex flex-col items-center justify-center p-4">
                <div className="w-full max-w-md bg-black rounded-lg overflow-hidden shadow-2xl relative aspect-video flex-shrink-0">
                    {isNative && creative ? (
                        creative.type === 'video' ? (
                            <video
                                src={creative.url}
                                autoPlay
                                muted
                                playsInline
                                preload="metadata"
                                className="w-full h-full object-contain"
                            />
                        ) : (
                            <img
                                src={creative.url}
                                alt="Advertisement content"
                                className="w-full h-full object-contain"
                            />
                        )
                    ) : (
                        // Programmatic Ad Renderers
                        currentSource === 'google' && programmaticConfig?.googleImaAdTagUrl ? (
                            <GoogleIMAPlayer
                                adTagUrl={programmaticConfig.googleImaAdTagUrl}
                                onComplete={onComplete}
                                onSkip={onSkip}
                                onError={handleError}
                            />
                        ) : currentSource === 'meta' && programmaticConfig?.metaPlacementId ? (
                            <MetaAdPlayer
                                placementId={programmaticConfig.metaPlacementId}
                                onComplete={onComplete}
                                onSkip={onSkip}
                                onError={handleError}
                            />
                        ) : currentSource === 'amazon' && programmaticConfig?.amazonPublisherId && programmaticConfig?.amazonAdSlotId ? (
                            <AmazonAdPlayer
                                publisherId={programmaticConfig.amazonPublisherId}
                                adSlotId={programmaticConfig.amazonAdSlotId}
                                onComplete={onComplete}
                                onSkip={onSkip}
                                onError={handleError}
                            />
                        ) : null
                    )}
                </div>

                {/* Optional UI elements shown only for Native ads right now */}
                {isNative && creative && (
                    <>
                        <div className="w-full max-w-md mt-4 flex items-center justify-between text-xs text-gray-400">
                            <ProgressBar progress={progress} />
                            <span className="ml-3 whitespace-nowrap tabular-nums">
                                {Math.ceil((progress / 100) * adDuration)}s remaining
                            </span>
                        </div>
                        <a
                            href={creative.destinationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full max-w-md mt-6 bg-white/10 hover:bg-white/15 transition-colors border border-white/20 p-4 rounded-xl flex items-center justify-between group cursor-pointer"
                        >
                            <div>
                                <h2 className="font-semibold text-white text-lg leading-tight mb-1 line-clamp-2">
                                    {creative.headline}
                                </h2>
                                <div className="text-sm text-blue-300 group-hover:text-blue-200 flex items-center font-medium">
                                    {creative.ctaText}
                                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    </>
                )}
            </div>

            <div className="p-4 text-center pb-8">
                <p className="text-xs text-gray-500 flex items-center justify-center">
                    Powered by <span className="font-semibold ml-1 text-gray-400">AdGate</span>
                </p>
            </div>
        </div>
    );
};
