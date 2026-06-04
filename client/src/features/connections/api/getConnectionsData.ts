import { getUserProfile } from "@/entities/profile/api";

import {
    getConnections,
    getIncomingConnectionRequests,
    getOutgoingConnectionRequests,
} from "./connections-api";
import {
    mapConnectionResponsesToRequestsAsync,
    mapProfileDtoToConnectionUser,
} from "../lib/mappers";
import type { Connection, ConnectionUser, ConnectionsData } from "../model/types";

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
    _authUserId: number
): Promise<ConnectionsData> {
    const [
        connectedUserIds,
        incomingRequestResponses,
        outgoingRequestResponses,
    ] = await Promise.all([
        getConnections(),
        getIncomingConnectionRequests(),
        getOutgoingConnectionRequests(),
    ]);

    const connections = await Promise.all(
        connectedUserIds.map(async (userId) => {
            const user = await getConnectionUserFromApi(userId);
            if (!user) return null;

            const connection: Connection = {
                id: userId,
                user,
                status: "accepted",
                createdAt: new Date(),
            };

            return connection;
        })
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
        connections: connections.filter(
            (connection): connection is Connection => connection !== null
        ),
    };
}
