import axios, { AxiosInstance } from 'axios';

let tokenGetter: (() => Promise<string>) | null = null;

export function configureApiClient(getToken: () => Promise<string>) {
    tokenGetter = getToken;
}

const client: AxiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
    timeout: 10000,
});

client.interceptors.request.use(async (config) => {
    if (tokenGetter) {
        const token = await tokenGetter();
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

client.interceptors.response.use(
    (res) => res,
    (error) => {
        const message = error.response?.data?.error ?? error.response?.data?.message ?? error.message;
        return Promise.reject(new Error(message));
    }
);

export default client;
