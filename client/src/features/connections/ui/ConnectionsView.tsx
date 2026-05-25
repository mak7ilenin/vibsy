import { useConnections } from "../api/queries";
import { useConnectionActions } from "../lib/useConnectionActions";
import { getErrorMessage } from "@/shared/api/errors";
import { Skeleton } from "@/shared/ui/skeleton";

import ConnectionTabs from "./ConnectionTabs";

type ConnectionsViewProps = {
    authUserId: number;
};

export default function ConnectionsView({ authUserId }: ConnectionsViewProps) {
    const connectionsQuery = useConnections(authUserId);
    const connectionActions = useConnectionActions(authUserId);

    const connectionData = connectionsQuery.data ?? {
        incomingRequests: [],
        outgoingRequests: [],
        connections: [],
    };

    return (
        <div className="w-full self-start overflow-y-auto">
            <div className="mx-auto max-w-3xl">
                {connectionsQuery.isError && (
                    <div className="mb-4 rounded-lg border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm text-destructive">
                        {getErrorMessage(connectionsQuery.error)}
                    </div>
                )}

                {connectionsQuery.isPending && (
                    <div className="space-y-3">
                        <Skeleton className="h-10 w-48" />
                        <Skeleton className="h-24 w-full" />
                        <Skeleton className="h-24 w-full" />
                    </div>
                )}

                {!connectionsQuery.isPending && (
                    <ConnectionTabs
                        incomingRequests={connectionData.incomingRequests}
                        outgoingRequests={connectionData.outgoingRequests}
                        connections={connectionData.connections}
                        actionRequestId={connectionActions.actionRequestId}
                        onRequestAction={connectionActions.onRequestAction}
                        onConnectionAction={connectionActions.onConnectionAction}
                    />
                )}
            </div>
        </div>
    );
}
