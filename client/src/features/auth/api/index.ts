import { api } from "@/shared/api/client";
import type { User } from '@/entities/user/model/types';
import { type AuthUser } from "@/app/providers/auth";
import { ApiError } from "@/shared/api/errors";

export type AuthPayload = { email: string; password: string }
type AuthResponse = User;

export function register(payload: AuthPayload) {
    return api<AuthResponse>('/auth/register', {
        method: 'POST',
        bodyJson: payload
    });
};

export function login(payload: AuthPayload) {
    return api<AuthResponse>('/auth/login', {
        method: 'POST',
        bodyJson: payload
    });
};

export function logout() {
    return api('/auth/logout', {
        method: 'POST'
    });
};

export async function getMe(): Promise<AuthUser | null> {
    try {
        return await api<AuthUser>("/me", {
            method: "GET",
        });
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
            return null;
        }

        throw error;
    }
};