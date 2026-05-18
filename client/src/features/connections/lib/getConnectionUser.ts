import { mockConnectionProfiles } from "@/features/connections/api/mock";
import type { ConnectionUser } from "@/features/connections/model/types";

export function getConnectionUser(userId: ConnectionUser["id"]) {
    return mockConnectionProfiles.find((profile) => profile.id === userId);
}
