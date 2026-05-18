import { getConnectionUser } from "@/features/connections/lib/getConnectionUser";
import type {
    ConnectionRequest,
    ConnectionRequestDirection,
    ConnectionResponse,
} from "@/features/connections/model/types";

function parseConnectionDate(value: ConnectionResponse["createdAt"]) {
    return value ? new Date(value) : undefined;
}

export function mapConnectionResponsesToRequests(
    connections: ConnectionResponse[],
    direction: ConnectionRequestDirection
): ConnectionRequest[] {
    return connections
        .map((connection): ConnectionRequest | null => {
            const otherUserId =
                direction === "incoming"
                    ? connection.requesterId
                    : connection.receiverId;
            const user = getConnectionUser(otherUserId);

            if (!user) return null;

            return {
                id: connection.id,
                user,
                direction,
                createdAt: parseConnectionDate(connection.createdAt),
            };
        })
        .filter((request): request is ConnectionRequest => request !== null);
}
