import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestDirection,
    ConnectionResponse,
    ConnectionStatus,
    ConnectionUser,
    ConnectionsData,
} from "../model/types";
import {
    getOtherConnectionUserId,
    mapConnectionResponseToCurrentConnection,
    mapConnectionResponseToRequest,
} from "../lib/mappers";

const mockConnections: ConnectionResponse[] = [
    {
        id: 1,
        requesterId: 3,
        receiverId: 2,
        status: "pending",
        createdAt: "2026-05-14T10:30:00",
    },
    {
        id: 2,
        requesterId: 4,
        receiverId: 2,
        status: "pending",
        createdAt: "2026-05-13T16:45:00",
    },
    {
        id: 3,
        requesterId: 2,
        receiverId: 5,
        status: "pending",
        createdAt: "2026-05-12T12:15:00",
    },
    {
        id: 4,
        requesterId: 2,
        receiverId: 6,
        status: "pending",
        createdAt: "2026-05-11T18:20:00",
    },
    {
        id: 5,
        requesterId: 1,
        receiverId: 2,
        status: "accepted",
        createdAt: "2026-05-10T09:00:00",
    },
    {
        id: 6,
        requesterId: 2,
        receiverId: 7,
        status: "rejected",
        createdAt: "2026-05-06T09:00:00",
    },
];

const mockConnectionProfiles: ConnectionUser[] = [
    {
        id: 1,
        firstName: "Ava",
        gender: "female",
        birthDate: "1998-04-12",
        location: {
            name: "Tallinn, Estonia",
            latitude: 59.437,
            longitude: 24.7536,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ava",
        online: true,
    },
    {
        id: 3,
        firstName: "Daniel",
        gender: "male",
        birthDate: "1996-08-21",
        location: {
            name: "Tartu, Estonia",
            latitude: 58.3776,
            longitude: 26.729,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Daniel",
        online: false,
    },
    {
        id: 4,
        firstName: "Maya",
        gender: "female",
        birthDate: "1999-01-05",
        location: {
            name: "Pärnu, Estonia",
            latitude: 58.3859,
            longitude: 24.4971,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Maya",
        online: true,
    },
    {
        id: 5,
        firstName: "Ethan",
        gender: "male",
        birthDate: "1997-11-17",
        location: {
            name: "Narva, Estonia",
            latitude: 59.3772,
            longitude: 28.1903,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ethan",
        online: true,
    },
    {
        id: 6,
        firstName: "Sofia",
        gender: "female",
        birthDate: "2000-06-30",
        location: {
            name: "Kohtla-Järve, Estonia",
            latitude: 59.3986,
            longitude: 27.2731,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Sofia",
        online: false,
    },
    {
        id: 7,
        firstName: "Nora",
        gender: "female",
        birthDate: "2001-03-19",
        location: {
            name: "Viljandi, Estonia",
            latitude: 58.3639,
            longitude: 25.59,
        },
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Nora",
        online: false,
    },
];

function getMockConnectionUser(userId: ConnectionUser["id"]) {
    return mockConnectionProfiles.find((profile) => profile.id === userId);
}

function getMockConnectionRequests(
    authUserId: number,
    direction: ConnectionRequestDirection
): ConnectionRequest[] {
    return mockConnections
        .filter((connection) => {
            if (connection.status !== "pending") return false;

            return direction === "incoming"
                ? connection.receiverId === authUserId
                : connection.requesterId === authUserId;
        })
        .map((connection) => {
            const userId =
                direction === "incoming"
                    ? connection.requesterId
                    : connection.receiverId;

            const user = getMockConnectionUser(userId);

            if (!user) return null;

            return mapConnectionResponseToRequest(connection, direction, user);
        })
        .filter((request): request is ConnectionRequest => request !== null);
}

function getMockCurrentConnections(authUserId: number): Connection[] {
    return mockConnections
        .filter(
            (connection) =>
                connection.status === "accepted" &&
                (connection.requesterId === authUserId ||
                    connection.receiverId === authUserId)
        )
        .map((connection) => {
            const otherUserId = getOtherConnectionUserId(
                connection,
                authUserId
            );

            const user = getMockConnectionUser(otherUserId);

            if (!user) return null;

            return mapConnectionResponseToCurrentConnection(connection, user);
        })
        .filter((connection): connection is Connection => connection !== null);
}

export function getMockConnectionsData(authUserId: number): ConnectionsData {
    return {
        incomingRequests: getMockConnectionRequests(authUserId, "incoming"),
        outgoingRequests: getMockConnectionRequests(authUserId, "outgoing"),
        connections: getMockCurrentConnections(authUserId),
    };
}

export function sendMockConnectionRequest(
    requesterId: number,
    receiverId: number
): ConnectionResponse {
    const existingConnection = mockConnections.find(
        (connection) =>
            (connection.requesterId === requesterId &&
                connection.receiverId === receiverId) ||
            (connection.requesterId === receiverId &&
                connection.receiverId === requesterId)
    );

    if (existingConnection) {
        existingConnection.status = "pending";
        existingConnection.requesterId = requesterId;
        existingConnection.receiverId = receiverId;
        existingConnection.createdAt = new Date().toISOString();

        return existingConnection;
    }

    const connection: ConnectionResponse = {
        id: Math.max(0, ...mockConnections.map((item) => item.id)) + 1,
        requesterId,
        receiverId,
        status: "pending",
        createdAt: new Date().toISOString(),
    };

    mockConnections.push(connection);

    return connection;
}

export function respondToMockConnectionRequest(
    connectionId: number,
    status: ConnectionStatus
): ConnectionResponse {
    const connection = mockConnections.find((item) => item.id === connectionId);

    if (!connection) {
        throw new Error("Connection request not found.");
    }

    connection.status = status;

    return connection;
}

export function deleteMockConnection(connectionId: number) {
    const index = mockConnections.findIndex((item) => item.id === connectionId);

    if (index === -1) {
        throw new Error("Connection not found.");
    }

    mockConnections.splice(index, 1);
}

export function deleteMockConnectionByUserId(authUserId: number, otherUserId: number) {
    const index = mockConnections.findIndex(
        (item) =>
            item.status === "accepted" &&
            ((item.requesterId === authUserId && item.receiverId === otherUserId) ||
                (item.requesterId === otherUserId && item.receiverId === authUserId))
    );

    if (index === -1) {
        throw new Error("Connection not found.");
    }

    mockConnections.splice(index, 1);
}
