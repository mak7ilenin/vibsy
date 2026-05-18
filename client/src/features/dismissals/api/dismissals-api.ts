import { api } from "@/shared/api/client";

export function dismissUser(dismissedId: number) {
    return api<void>(`/dismissals/${dismissedId}`, {
        method: "POST",
    });
}
