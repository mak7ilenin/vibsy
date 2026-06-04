import { useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { useOpenOrCreateChat } from "@/features/chats/api/mutations";

import {
    useDeleteConnection,
    useDisconnectConnection,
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
    const disconnectConnectionMutation = useDisconnectConnection(authUserId);
    const openChatMutation = useOpenOrCreateChat();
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
            disconnectConnectionMutation.mutate(connection.user.id, {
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

        if (action === 'message') {
            openChatMutation.mutate(connection.user.id);
        }
    }

    return {
        actionRequestId,
        onRequestAction: handleRequestAction,
        onConnectionAction: handleConnectionAction,

        sendConnectionRequest: sendConnectionRequestMutation.mutateAsync,

        isSendingConnectionRequest: sendConnectionRequestMutation.isPending,
        isOpeningChat: openChatMutation.isPending
    };
}
