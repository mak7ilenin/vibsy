import type { Profile } from "@/entities/profile/model/types";

export type ConnectionStatus = "accepted" | "rejected" | "pending";
export type ConnectionRequestDirection = "incoming" | "outgoing";
export type ConnectionRequestAction = "accept" | "reject" | "cancel";
export type CurrentConnectionAction = "message" | "disconnect";

export interface ConnectionResponse {
    id: number;
    requesterId: number;
    receiverId: number;
    status: ConnectionStatus;
    createdAt?: string; // not yet implemented on server
}

export type ConnectionUser = Pick<
    Profile,
    'id' | 'firstName' | 'location' | 'birthDate' | 'avatar' | 'gender' | 'online'
>;

export interface Connection {
    id: number;
    user: ConnectionUser;
    status: ConnectionStatus;
    createdAt: Date;
}

export type ConnectionRequest = {
    id: number;
    user: ConnectionUser;
    direction: ConnectionRequestDirection;
    createdAt?: string;
};

export type ConnectionsData = {
    incomingRequests: ConnectionRequest[];
    outgoingRequests: ConnectionRequest[];
    connections: Connection[];
};