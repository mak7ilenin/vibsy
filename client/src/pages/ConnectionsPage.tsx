import { useMemo } from "react";

import { useAuth } from "@/app/providers/auth";
import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestAction,
    CurrentConnectionAction,
} from "@/features/connections/model/types";
import { getCurrentConnections } from "@/features/connections/lib/getCurrentConnections";
import { getConnectionRequests } from "@/features/connections/lib/getConnectionRequests";
import ConnectionTabs from "@/features/connections/ui/ConnectionTabs";

export default function ConnectionsPage() {
    const { user: authUser } = useAuth();

    const incomingRequests = useMemo(
        () =>
            authUser
                ? getConnectionRequests(authUser.id, "incoming")
                : [],
        [authUser]
    );

    const outgoingRequests = useMemo(
        () =>
            authUser
                ? getConnectionRequests(authUser.id, "outgoing")
                : [],
        [authUser]
    );

    const connections = useMemo(
        () => (authUser ? getCurrentConnections(authUser.id) : []),
        [authUser]
    );

    function handleRequestAction(
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) {
        // TODO: replace with real connection request API actions.
        console.log("Connection request action", {
            action,
            connectionId: request.id,
            userId: request.user.id,
        });
    }

    function handleConnectionAction(
        action: CurrentConnectionAction,
        connection: Connection
    ) {
        // TODO: replace with profile navigation and chat opening.
        console.log("Current connection action", {
            action,
            connectionId: connection.id,
            userId: connection.user.id,
        });
    }

    return (
        <div className="h-[calc(100dvh-6rem)] overflow-y-auto pb-10 sm:h-[calc(100dvh-11.5rem)]">
            <div className="mx-auto max-w-3xl py-4 sm:py-8">
                <ConnectionTabs
                    incomingRequests={incomingRequests}
                    outgoingRequests={outgoingRequests}
                    connections={connections}
                    onRequestAction={handleRequestAction}
                    onConnectionAction={handleConnectionAction}
                />
            </div>
        </div>
    );
}
