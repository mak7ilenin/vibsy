import type { Profile } from "@/entities/profile/model/types";

export type ConnectionStatus = "accepted" | "rejected" | "pending";
export type ConnectionRequestDirection = "incoming" | "outgoing";
export type ConnectionRequestAction = "accept" | "decline" | "cancel";
export type CurrentConnectionAction = "message";

export interface ConnectionResponse {
    id: number;
    requesterId: number;
    receiverId: number;
    status: ConnectionStatus;
    createdAt: Date;
}

export type ConnectionUser = Pick<
    Profile,
    'id' | 'firstName' | 'location' | 'birthDate' | 'avatar' | 'gender'
> & {
    matchPercentage: number;
    online: boolean;
};

export type ConnectionPreviewProfile = Profile & {
    online: boolean;
};

export interface Connection {
    id: number;
    user: ConnectionUser;
    status: ConnectionStatus;
    createdAt: Date;
}

export interface ConnectionRequest {
    id: number;
    user: ConnectionUser;
    direction: ConnectionRequestDirection;
    createdAt: Date;
}
