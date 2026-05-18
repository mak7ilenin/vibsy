import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
    deleteConnection,
    getIncomingConnectionRequests,
    respondToConnectionRequest,
    sendConnectionRequest,
} from "./connections-api";
import type { ConnectionResponseStatus } from "../model/types";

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
        queryFn: getIncomingConnectionRequests,
    });
}

export function useSendConnectionRequest() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: sendConnectionRequest,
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
        }) => respondToConnectionRequest(connectionId, status),
        onSuccess: invalidateConnectionData,
    });
}

export function useDeleteConnection() {
    const invalidateConnectionData = useInvalidateConnectionData();

    return useMutation({
        mutationFn: deleteConnection,
        onSuccess: invalidateConnectionData,
    });
}
