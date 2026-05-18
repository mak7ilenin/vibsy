import { mockConnections } from "@/features/connections/api/mock";
import { getConnectionUser } from "@/features/connections/lib/getConnectionUser";
import type {
    ConnectionRequest,
    ConnectionRequestDirection,
} from "@/features/connections/model/types";

export function getConnectionRequests(
    userId: number,
    direction: ConnectionRequestDirection
): ConnectionRequest[] {
    return mockConnections
        .filter((connection) => {
            if (connection.status !== "pending") return false;

            return direction === "incoming"
                ? connection.receiverId === userId
                : connection.requesterId === userId;
        })
        .map((connection) => {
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
                createdAt: connection.createdAt,
            };
        })
        .filter((request): request is ConnectionRequest => request !== null);
}
