declare namespace google {
    export namespace ima {
        export class AdDisplayContainer {
            constructor(containerElement: HTMLElement, videoElement?: HTMLVideoElement);
            initialize(): void;
            destroy(): void;
        }
        export class AdsLoader {
            constructor(container: AdDisplayContainer);
            requestAds(adsRequest: AdsRequest): void;
            addEventListener(type: string, listener: (event: any) => void, useCapture?: boolean): void;
            removeEventListener(type: string, listener: (event: any) => void): void;
            destroy(): void;
            getSettings(): AdsLoaderSettings;
        }
        export class AdsLoaderSettings {
            setVpaidMode(mode: number): void;
        }
        export class AdsRenderingSettings {
            restoreCustomPlaybackStateOnAdBreakComplete: boolean;
        }
        export enum ImaSdkSettings {
            VpaidMode
        }
        export class AdsRequest {
            adTagUrl: string;
            linearAdSlotWidth: number;
            linearAdSlotHeight: number;
            nonLinearAdSlotWidth: number;
            nonLinearAdSlotHeight: number;
        }
        export class AdsManagerLoadedEvent {
            getAdsManager(videoElement: HTMLVideoElement, adsRenderingSettings?: AdsRenderingSettings): AdsManager;
            static Type: { ADS_MANAGER_LOADED: string };
        }
        export class AdErrorEvent {
            getError(): any;
            static Type: { AD_ERROR: string };
        }
        export class AdsManager {
            init(width: number, height: number, viewMode: string): void;
            start(): void;
            destroy(): void;
            addEventListener(type: string, listener: (event: any) => void): void;
            removeEventListener(type: string, listener: (event: any) => void): void;
        }
        export class AdEvent {
            static Type: {
                LOADED: string;
                STARTED: string;
                COMPLETE: string;
                SKIPPED: string;
                USER_CLOSE: string;
                ALL_ADS_COMPLETED: string;
            };
        }
        export enum ViewMode {
            NORMAL = 'normal',
            FULLSCREEN = 'fullscreen'
        }
    }
}

interface Window {
    google: typeof google;
}
