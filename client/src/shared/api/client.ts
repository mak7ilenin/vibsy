import { handleError } from '@/shared/api/errors';

const API_ENDPOINT = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

type ApiOptions = Omit<RequestInit, "body"> & {
    bodyJson?: unknown;
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<T> {
    const { headers, bodyJson, ...rest } = options;

    const res = await fetch(`${API_ENDPOINT}${url}`, {
        ...rest,
        headers: {
            ...(bodyJson ? { "Content-Type": "application/json" } : {}),
            ...headers,
        },
        body: bodyJson ? JSON.stringify(bodyJson) : undefined,
        credentials: "include",
    });

    if (!res.ok) {
        await handleError(res);
    }

    if (res.status === 204) {
        return undefined as T;
    }

    return res.json();
}