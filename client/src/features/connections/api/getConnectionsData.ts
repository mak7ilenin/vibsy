import { getUserProfile } from "@/entities/profile/api";

import { getConnections } from "./connections-api";
import {
    mapConnectionResponsesToCurrentConnectionsAsync,
    mapConnectionResponsesToRequestsAsync,
    mapProfileDtoToConnectionUser,
} from "../lib/mappers";
import type { ConnectionUser, ConnectionsData } from "../model/types";

async function getConnectionUserFromApi(
    userId: number
): Promise<ConnectionUser | undefined> {
    try {
        const profile = await getUserProfile(userId);

        return mapProfileDtoToConnectionUser(userId, profile);
    } catch {
        // TODO: Backend should return participant summaries in connection/request DTOs.
        // For now, skip items whose participant profile cannot be fetched.
        return undefined;
    }
}

export async function getConnectionsDataFromApi(
    authUserId: number
): Promise<ConnectionsData> {
    const allConnections = await getConnections();

    const incomingRequestResponses = allConnections.filter(
        (connection) =>
            connection.status === "pending" &&
            connection.receiverId === authUserId
    );

    const outgoingRequestResponses = allConnections.filter(
        (connection) =>
            connection.status === "pending" &&
            connection.requesterId === authUserId
    );

    const acceptedConnectionResponses = allConnections.filter(
        (connection) =>
            connection.status === "accepted" &&
            (connection.requesterId === authUserId ||
                connection.receiverId === authUserId)
    );

    return {
        incomingRequests: await mapConnectionResponsesToRequestsAsync(
            incomingRequestResponses,
            "incoming",
            getConnectionUserFromApi
        ),
        outgoingRequests: await mapConnectionResponsesToRequestsAsync(
            outgoingRequestResponses,
            "outgoing",
            getConnectionUserFromApi
        ),
        connections: await mapConnectionResponsesToCurrentConnectionsAsync(
            acceptedConnectionResponses,
            authUserId,
            getConnectionUserFromApi
        ),
    };
}
