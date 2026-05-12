import { handleError } from '@/shared/api/errors';

const API_ENDPOINT = import.meta.env.VITE_API_URL ?? "http://localhost:8080";

type ApiOptions = Omit<RequestInit, "body"> & {
    bodyJson?: unknown;
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<T> {
    const { headers, bodyJson, ...rest } = options;

    const hasJsonBody = bodyJson !== undefined

    const res = await fetch(`${API_ENDPOINT}${url}`, {
        ...rest,
        headers: {
            ...(hasJsonBody ? { "Content-Type": "application/json" } : {}),
            ...headers,
        },
        body: hasJsonBody ? JSON.stringify(bodyJson) : undefined,
        credentials: "include",
    });

    if (!res.ok) await handleError(res);

    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
}