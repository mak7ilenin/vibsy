import type { ProfileDto } from "@/entities/profile/model/dto";
import { mapLocationToProfileLocation } from "@/entities/profile/lib/mappers";

import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestDirection,
    ConnectionResponse,
    ConnectionUser,
} from "../model/types";

export function mapProfileDtoToConnectionUser(
    userId: number,
    profile: ProfileDto
): ConnectionUser {
    return {
        id: userId,
        firstName: profile.firstName,
        location: mapLocationToProfileLocation(
            profile.location,
            profile.latitude,
            profile.longitude
        ),
        birthDate: profile.birthDate,
        avatar: profile.pictureUrl,
        gender: profile.gender,
        online: profile.online,
    };
}

export function getOtherConnectionUserId(
    connection: ConnectionResponse,
    authUserId: number
) {
    return connection.receiverId === authUserId
        ? connection.requesterId
        : connection.receiverId;
}

export function mapConnectionResponseToRequest(
    connection: ConnectionResponse,
    direction: ConnectionRequestDirection,
    user: ConnectionUser
): ConnectionRequest {
    return {
        id: connection.id,
        user,
        direction,
        createdAt: connection.createdAt,
    };
}

export function mapConnectionResponseToCurrentConnection(
    connection: ConnectionResponse,
    user: ConnectionUser
): Connection {
    return {
        id: connection.id,
        user,
        status: connection.status,
        createdAt: new Date(connection.createdAt ?? Date.now()),
    };
}

export async function mapConnectionResponsesToRequestsAsync(
    connections: ConnectionResponse[],
    direction: ConnectionRequestDirection,
    getUser: (userId: number) => Promise<ConnectionUser | undefined>
): Promise<ConnectionRequest[]> {
    const mapped = await Promise.all(
        connections.map(async (connection) => {
            const userId =
                direction === "incoming"
                    ? connection.requesterId
                    : connection.receiverId;

            const user = await getUser(userId);

            if (!user) return null;

            return mapConnectionResponseToRequest(connection, direction, user);
        })
    );

    return mapped.filter(
        (request): request is ConnectionRequest => request !== null
    );
}

export async function mapConnectionResponsesToCurrentConnectionsAsync(
    connections: ConnectionResponse[],
    authUserId: number,
    getUser: (userId: number) => Promise<ConnectionUser | undefined>
): Promise<Connection[]> {
    const mapped = await Promise.all(
        connections.map(async (connection) => {
            const otherUserId = getOtherConnectionUserId(
                connection,
                authUserId
            );

            const user = await getUser(otherUserId);

            if (!user) return null;

            return mapConnectionResponseToCurrentConnection(connection, user);
        })
    );

    return mapped.filter(
        (connection): connection is Connection => connection !== null
    );
}
