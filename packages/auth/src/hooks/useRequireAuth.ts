import { useUser } from '@auth0/nextjs-auth0';
import { useRouter } from 'next/router';
import { useEffect } from 'react';

export function useRequireAuth() {
    const { user, isLoading, error } = useUser();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.replace('/api/auth/login');
        }
    }, [user, isLoading, router]);

    return { user, isLoading, error };
}
