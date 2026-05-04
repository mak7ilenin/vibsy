import { api } from "@/shared/api/client";

type AuthPayload = { email: string; password: string }
type RegistrationResponse = { id: number; email: string }

type LoginResponse = {
    id: number;
    email: string;
    token: string;
    tokenType: string;
}

export function register(payload: AuthPayload) {
    return api<RegistrationResponse>('/auth/register', {
        method: 'POST',
        bodyJson: payload
    });
}

export function login(payload: AuthPayload) {
    return api<LoginResponse>('/auth/login', {
        method: 'POST',
        bodyJson: payload
    });
}