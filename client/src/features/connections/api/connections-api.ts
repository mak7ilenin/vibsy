import { api } from "@/shared/api/client";

import type {
    ConnectionResponse,
    ConnectionStatus,
} from "../model/types";

export function getConnections() {
    return api<number[]>("/connections", {
        method: "GET",
    });
}

export function getIncomingConnectionRequests() {
    return api<ConnectionResponse[]>("/connections/requests", {
        method: "GET",
    });
}

export function getOutgoingConnectionRequests() {
    return api<ConnectionResponse[]>("/connections/requests/outgoing", {
        method: "GET",
    });
}

export function sendConnectionRequest(receiverId: number) {
    return api<ConnectionResponse>(`/connections/${receiverId}`, {
        method: "POST",
    });
}

export function respondToConnectionRequest(
    connectionId: number,
    status: ConnectionStatus
) {
    return api<ConnectionResponse>(
        `/connections/${connectionId}?status=${status}`,
        {
            method: "PUT",
        }
    );
}

export function deleteConnection(connectionId: number) {
    return api<void>(`/connections/${connectionId}`, {
        method: "DELETE",
    });
}

export function deleteConnectionByUserId(userId: number) {
    return api<void>(`/connections/users/${userId}`, {
        method: "DELETE",
    });
}
