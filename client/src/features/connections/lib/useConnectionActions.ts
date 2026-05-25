import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";

import {
    useDeleteConnection,
    useRespondToConnectionRequest,
    useSendConnectionRequest,
} from "../api/mutations";
import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestAction,
    CurrentConnectionAction,
} from "../model/types";

export function useConnectionActions(authUserId: number) {
    const [actionRequestId, setActionRequestId] =
        useState<ConnectionRequest["id"] | null>(null);

    const respondToRequestMutation = useRespondToConnectionRequest();
    const deleteConnectionMutation = useDeleteConnection();
    const sendConnectionRequestMutation = useSendConnectionRequest(authUserId);

    async function handleRequestAction(
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) {
        setActionRequestId(request.id);

        try {
            if (action === "cancel") {
                await deleteConnectionMutation.mutateAsync(request.id);
                toast.success("Connection request cancelled.");
                return;
            }

            await respondToRequestMutation.mutateAsync({
                connectionId: request.id,
                status: action === "accept" ? "accepted" : "rejected",
            });

            toast.success(
                action === "accept"
                    ? "Connection request accepted."
                    : "Connection request declined."
            );
        } catch (error) {
            if (action === "cancel") {
                toast.error(
                    `Failed to cancel request: ${getErrorMessage(error)}`
                );
                return;
            }

            toast.error(
                action === "accept"
                    ? `Failed to accept request: ${getErrorMessage(error)}`
                    : `Failed to decline request: ${getErrorMessage(error)}`
            );
        } finally {
            setActionRequestId(null);
        }
    }

    function handleConnectionAction(
        action: CurrentConnectionAction,
        connection: Connection
    ) {
        if (action === "disconnect") {
            deleteConnectionMutation.mutate(connection.id, {
                onSuccess: () => {
                    toast.success("Connection removed.");
                },
                onError: (error) => {
                    toast.error(
                        `Failed to disconnect: ${getErrorMessage(error)}`
                    );
                },
            });

            return;
        }

        // TODO: Replace with chat opening.
        console.log("Current connection action", {
            action,
            connectionId: connection.id,
            userId: connection.user.id,
        });
    }

    return {
        actionRequestId,
        onRequestAction: handleRequestAction,
        onConnectionAction: handleConnectionAction,

        sendConnectionRequest: sendConnectionRequestMutation.mutateAsync,

        isSendingConnectionRequest: sendConnectionRequestMutation.isPending,
    };
}
