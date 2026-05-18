import { mockConnectionPreviewProfiles } from "@/features/connections/api/mock";
import type { ConnectionUser } from "@/features/connections/model/types";

export function getConnectionPreviewProfile(userId: ConnectionUser["id"]) {
    return mockConnectionPreviewProfiles.find((profile) => profile.id === userId);
}
