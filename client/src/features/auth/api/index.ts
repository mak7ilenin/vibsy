import type { LoginPayload, LoginResponse } from "@/features/auth/api/types";
import { api } from "@/shared/api/client";

export async function login(payload: LoginPayload) {
    return api<LoginResponse>('/api/login', {
        method: 'POST',
        bodyJson: payload
    })
}