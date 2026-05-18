import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestAction,
    CurrentConnectionAction,
} from "@/features/connections/model/types";
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/shared/ui/tabs";

import ConnectionRequestsSection from "./ConnectionRequestsSection";
import CurrentConnectionsSection from "./CurrentConnectionsSection";

type ConnectionTabsProps = {
    incomingRequests: ConnectionRequest[];
    outgoingRequests: ConnectionRequest[];
    connections: Connection[];
    onRequestAction: (
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) => void;
    onConnectionAction: (
        action: CurrentConnectionAction,
        connection: Connection
    ) => void;
};

export default function ConnectionTabs({
    incomingRequests,
    outgoingRequests,
    connections,
    onRequestAction,
    onConnectionAction,
}: ConnectionTabsProps) {
    return (
        <Tabs defaultValue="requests" className="gap-6">
            <TabsList className="w-full sm:w-fit">
                <TabsTrigger value="requests">Requests</TabsTrigger>
                <TabsTrigger value="connections">Connections</TabsTrigger>
            </TabsList>

            <TabsContent value="requests" className="space-y-10">
                <ConnectionRequestsSection
                    title="Incoming requests"
                    emptyMessage="No incoming requests"
                    requests={incomingRequests}
                    onAction={onRequestAction}
                />

                <ConnectionRequestsSection
                    title="Outgoing requests"
                    emptyMessage="No outgoing requests"
                    requests={outgoingRequests}
                    onAction={onRequestAction}
                />
            </TabsContent>

            <TabsContent value="connections">
                <CurrentConnectionsSection
                    connections={connections}
                    onAction={onConnectionAction}
                />
            </TabsContent>
        </Tabs>
    );
}
