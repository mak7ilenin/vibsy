import { mockConnections } from "@/features/connections/api/mock";
import { getConnectionUser } from "@/features/connections/lib/getConnectionUser";
import type { Connection } from "@/features/connections/model/types";

export function getCurrentConnections(userId: number): Connection[] {
    return mockConnections
        .filter(
            (connection) =>
                connection.status === "accepted" &&
                (connection.requesterId === userId ||
                    connection.receiverId === userId)
        )
        .map((connection) => {
            const otherUserId =
                connection.receiverId === userId
                    ? connection.requesterId
                    : connection.receiverId;
            const user = getConnectionUser(otherUserId);

            if (!user) return null;

            return {
                id: connection.id,
                user,
                status: connection.status,
                createdAt: new Date(connection.createdAt ?? Date.now()),
            };
        })
        .filter((connection): connection is Connection => connection !== null);
}
