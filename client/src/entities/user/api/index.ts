import { api } from "@/shared/api/client";

import type { PublicUserSummary } from "../model/types";

export function getPublicUserSummary(userId: number) {
    return api<PublicUserSummary>(`/users/${userId}`, {
        method: "GET",
    });
}