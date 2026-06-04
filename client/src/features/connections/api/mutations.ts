import { useMutation, useQueryClient } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";

import {
    deleteConnection,
    deleteConnectionByUserId,
    respondToConnectionRequest,
    sendConnectionRequest,
} from "./connections-api";
import {
    deleteMockConnection,
    deleteMockConnectionByUserId,
    respondToMockConnectionRequest,
    sendMockConnectionRequest,
} from "./mock";
import { connectionQueryKeys } from "./queryKeys";
import type {
    ConnectionResponse,
    ConnectionStatus,
} from "../model/types";

function useInvalidateConnectionData() {
    const queryClient = useQueryClient();

    return async () => {
        await Promise.all([
            queryClient.invalidateQueries({
                queryKey: connectionQueryKeys.all,
            }),
            queryClient.invalidateQueries({
                queryKey: ["recommendations"],
            }),
        ]);
    };
}

export function useSendConnectionRequest(authUserId: number) {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: (receiverId: number) => {
            if (isMockMode) {
                return Promise.resolve<ConnectionResponse>(
                    sendMockConnectionRequest(authUserId, receiverId)
                );
            }

            return sendConnectionRequest(receiverId);
        },
        onSuccess: invalidateConnectionData,
    });
}

export function useRespondToConnectionRequest() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: ({
            connectionId,
            status,
        }: {
            connectionId: number;
            status: ConnectionStatus;
        }) => {
            if (isMockMode) {
                return Promise.resolve<ConnectionResponse>(
                    respondToMockConnectionRequest(connectionId, status)
                );
            }

            return respondToConnectionRequest(connectionId, status);
        },
        onSuccess: invalidateConnectionData,
    });
}

export function useDeleteConnection() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: (connectionId: number) => {
            if (isMockMode) {
                return Promise.resolve(deleteMockConnection(connectionId));
            }

            return deleteConnection(connectionId);
        },
        onSuccess: invalidateConnectionData,
    });
}

export function useDisconnectConnection(authUserId: number) {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: (userId: number) => {
            if (isMockMode) {
                return Promise.resolve(deleteMockConnectionByUserId(authUserId, userId));
            }

            return deleteConnectionByUserId(userId);
        },
        onSuccess: invalidateConnectionData,
    });
}
