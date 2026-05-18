import { useMemo, useState } from "react";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";

import {
    useIncomingConnectionRequests,
    useDeleteConnection,
    useRespondToConnectionRequest,
} from "../api/queries";
import { getConnectionRequests } from "../lib/getConnectionRequests";
import { getCurrentConnections } from "../lib/getCurrentConnections";
import { getMockIncomingConnectionRequests } from "../lib/getMockIncomingConnectionRequests";
import { mapConnectionResponsesToRequests } from "../lib/mapConnectionRequests";
import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestAction,
    CurrentConnectionAction,
} from "../model/types";

import ConnectionTabs from "./ConnectionTabs";

type ConnectionsViewProps = {
    authUserId: number;
};

export default function ConnectionsView({ authUserId }: ConnectionsViewProps) {
    const [actionRequestId, setActionRequestId] =
        useState<ConnectionRequest["id"] | null>(null);

    const incomingRequestsQuery = useIncomingConnectionRequests();
    const respondToRequestMutation = useRespondToConnectionRequest();
    const deleteConnectionMutation = useDeleteConnection();
    const [cancelledOutgoingRequestIds, setCancelledOutgoingRequestIds] =
        useState<ConnectionRequest["id"][]>([]);
    const [disconnectedConnectionIds, setDisconnectedConnectionIds] =
        useState<Connection["id"][]>([]);

    const incomingRequests = useMemo(
        () => {
            if (incomingRequestsQuery.data?.length) {
                return mapConnectionResponsesToRequests(
                    incomingRequestsQuery.data,
                    "incoming"
                );
            }

            // TODO: Remove this fallback once backend returns usable incoming requests plus profile display data.
            return getMockIncomingConnectionRequests();
        },
        [incomingRequestsQuery.data]
    );

    const outgoingRequests = useMemo(
        // TODO: Replace with real outgoing requests endpoint when backend provides it.
        () =>
            getConnectionRequests(authUserId, "outgoing").filter(
                (request) => !cancelledOutgoingRequestIds.includes(request.id)
            ),
        [authUserId, cancelledOutgoingRequestIds]
    );

    const connections = useMemo(
        // TODO: Replace with real accepted connections endpoint when backend provides it.
        () =>
            getCurrentConnections(authUserId).filter(
                (connection) => !disconnectedConnectionIds.includes(connection.id)
            ),
        [authUserId, disconnectedConnectionIds]
    );

    async function handleRequestAction(
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) {
        if (action === "cancel") {
            // TODO: Replace with real outgoing requests endpoint when backend provides it.
            setActionRequestId(request.id);

            try {
                await deleteConnectionMutation.mutateAsync(request.id);
                setCancelledOutgoingRequestIds((ids) => [...ids, request.id]);
                toast.success("Connection request cancelled.");
            } catch (error) {
                toast.error(`Failed to cancel request: ${getErrorMessage(error)}`);
            } finally {
                setActionRequestId(null);
            }

            return;
        }

        setActionRequestId(request.id);

        try {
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
            // TODO: Once current connections are loaded from the backend, this mutation will work with real connection ids.
            deleteConnectionMutation.mutate(connection.id, {
                onSuccess: () => {
                    setDisconnectedConnectionIds((ids) => [
                        ...ids,
                        connection.id,
                    ]);
                    toast.success("Connection removed.");
                },
                onError: (error) => {
                    toast.error(`Failed to disconnect: ${getErrorMessage(error)}`);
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

    return (
        <div className="h-[calc(100dvh-6rem)] overflow-y-auto pb-10 sm:h-[calc(100dvh-11.5rem)]">
            <div className="mx-auto max-w-3xl py-4 sm:py-8">
                {incomingRequestsQuery.isError && (
                    <div className="mb-4 rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {getErrorMessage(incomingRequestsQuery.error)}
                    </div>
                )}

                <ConnectionTabs
                    incomingRequests={incomingRequests}
                    outgoingRequests={outgoingRequests}
                    connections={connections}
                    actionRequestId={actionRequestId}
                    onRequestAction={handleRequestAction}
                    onConnectionAction={handleConnectionAction}
                />
            </div>
        </div>
    );
}
