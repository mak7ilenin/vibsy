import { mockConnections } from "@/features/connections/api/mock";
import type {
    ConnectionRequest,
    ConnectionRequestDirection,
} from "@/features/connections/model/types";
import { mapConnectionResponsesToRequests } from "./mapConnectionRequests";

export function getConnectionRequests(
    userId: number,
    direction: ConnectionRequestDirection
): ConnectionRequest[] {
    const requests = mockConnections
        .filter((connection) => {
            if (connection.status !== "pending") return false;

            return direction === "incoming"
                ? connection.receiverId === userId
                : connection.requesterId === userId;
        });

    return mapConnectionResponsesToRequests(requests, direction);
}
