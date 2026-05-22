import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { isMockMode } from "@/shared/config/env";

import {
    deleteConnection,
    getIncomingConnectionRequests,
    respondToConnectionRequest,
    sendConnectionRequest,
} from "./connections-api";
import { mockConnections } from "./mock";
import type { ConnectionResponse, ConnectionResponseStatus } from "../model/types";

export const connectionQueryKeys = {
    all: ["connections"] as const,
    requests: ["connections", "requests"] as const,
    incomingRequests: ["connections", "requests", "incoming"] as const,
};

function useInvalidateConnectionData() {
    const queryClient = useQueryClient();

    return async () => {
        await Promise.all([
            queryClient.invalidateQueries({ queryKey: connectionQueryKeys.all }),
            queryClient.invalidateQueries({ queryKey: ["recommendations"] }),
        ]);
    };
}

export function useIncomingConnectionRequests() {
    return useQuery({
        queryKey: connectionQueryKeys.incomingRequests,
        queryFn: () => isMockMode ? mockConnections : getIncomingConnectionRequests(),
    });
}

export function useSendConnectionRequest() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: (receiverId: number) =>
            isMockMode
                ? Promise.resolve<ConnectionResponse>({
                    id: Date.now(),
                    requesterId: 2,
                    receiverId,
                    status: "pending",
                    createdAt: new Date().toISOString(),
                })
                : sendConnectionRequest(receiverId),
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
            status: ConnectionResponseStatus;
        }) =>
            isMockMode
                ? Promise.resolve<ConnectionResponse>({
                    id: connectionId,
                    requesterId: 0,
                    receiverId: 0,
                    status,
                    createdAt: new Date().toISOString(),
                })
                : respondToConnectionRequest(connectionId, status),
        onSuccess: invalidateConnectionData,
    });
}

export function useDeleteConnection() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: (connectionId: number) =>
            isMockMode ? Promise.resolve(void connectionId) : deleteConnection(connectionId),
        onSuccess: invalidateConnectionData,
    });
}
