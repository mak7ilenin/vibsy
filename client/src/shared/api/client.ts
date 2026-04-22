import { handleError } from '@/shared/api/errors';

type ApiOptions = RequestInit & {
    bodyJson?: unknown;
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<T> {
    const { headers, bodyJson, ...rest } = options;

    const res = await fetch(url, {
        ...rest,
        headers: {
            'Content-Type': 'application/json',
            ...headers,
        },
        body: bodyJson ? JSON.stringify(bodyJson) : rest.body,
        credentials: 'include',
    });

    if (!res.ok) {
        await handleError(res);
    }

    if (res.status === 204) {
        return undefined as T;
    }

    return res.json() as Promise<T>;
}