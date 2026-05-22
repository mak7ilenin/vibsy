import { mockConnectionPreviewProfiles } from "@/features/connections/api/mock";
import type { ConnectionUser } from "@/features/connections/model/types";
import { isMockMode } from "@/shared/config/env";

export function getConnectionPreviewProfile(userId: ConnectionUser["id"]) {
    if (!isMockMode) return undefined;

    return mockConnectionPreviewProfiles.find((profile) => profile.id === userId);
}
