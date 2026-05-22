import { mockConnectionProfiles } from "@/features/connections/api/mock";
import type { ConnectionUser } from "@/features/connections/model/types";
import { isMockMode } from "@/shared/config/env";

export function getConnectionUser(userId: ConnectionUser["id"]) {
    if (!isMockMode) return undefined;

    return mockConnectionProfiles.find((profile) => profile.id === userId);
}
