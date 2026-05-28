import { handleError } from '@/shared/api/errors';
import { API_URL } from '../config/env';

type ApiOptions = RequestInit & {
    bodyJson?: unknown;
};

export async function api<T>(url: string, options: ApiOptions = {}): Promise<T> {
    const { headers, bodyJson, body, ...rest } = options;

    const hasJsonBody = bodyJson !== undefined;
    const hasBody = body !== undefined;

    if (hasJsonBody && hasBody) {
        throw new Error("Use either bodyJson or body, not both.");
    }

    const res = await fetch(`${API_URL}${url}`, {
        ...rest,
        headers: {
            ...(hasJsonBody ? { "Content-Type": "application/json" } : {}),
            ...headers,
        },
        body: hasJsonBody ? JSON.stringify(bodyJson) : body,
        credentials: "include",
    });

    if (!res.ok) await handleError(res);

    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
}