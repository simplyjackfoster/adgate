import { GetServerSideProps } from 'next';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { useScan } from '../hooks/useScan';
import { AdInterstitial } from '../components/AdInterstitial';
import { ErrorState } from '../components/ErrorState';

export default function ScanPage({ code }: { code: string }) {
    const router = useRouter();
    const { data, isLoading, error, recordImpression } = useScan(code);

    if (isLoading) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
                <div className="animate-pulse flex flex-col items-center">
                    <div className="text-[#0F4C81] font-bold text-3xl mb-4 tracking-tight">AdGate</div>
                    <div className="h-6 w-6 rounded-full border-2 border-t-[#0F4C81] border-r-[#0F4C81] border-b-[#e8f1fb] border-l-[#e8f1fb] animate-spin"></div>
                </div>
            </div>
        );
    }

    if (error || !data) {
        return <ErrorState message={error || 'QR code not found'} />;
    }

    if (!data.adCreative && !data.programmaticConfig) {
        // No ad assigned; redirect immediately
        window.location.replace(data.menuUrl);
        return null;
    }

    const handleComplete = () => {
        recordImpression(true);
        window.location.replace(data.menuUrl);
    };

    const handleSkip = (skippedAtSeconds: number) => {
        recordImpression(false, skippedAtSeconds);
        window.location.replace(data.menuUrl);
    };

    return (
        <>
            <Head>
                <title>{data.restaurant.name} Menu - AdGate</title>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
            </Head>
            <main>
                <AdInterstitial
                    creative={data.adCreative}
                    programmaticConfig={data.programmaticConfig}
                    restaurant={data.restaurant}
                    onComplete={handleComplete}
                    onSkip={handleSkip}
                />
            </main>
        </>
    );
}

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
    return {
        props: {
            code: params?.code as string,
        },
    };
};
