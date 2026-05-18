import { useMemo, useState } from "react";

import { getConnectionPreviewProfile } from "@/features/connections/lib/getConnectionPreviewProfile";
import ProfilePreviewDialog from "@/features/profile-preview/ui/ProfilePreviewDialog";
import type {
    Connection,
    ConnectionRequest,
    ConnectionRequestAction,
    ConnectionUser,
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
    isIncomingLoading?: boolean;
    actionRequestId?: ConnectionRequest["id"] | null;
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
    isIncomingLoading,
    actionRequestId,
    onRequestAction,
    onConnectionAction,
}: ConnectionTabsProps) {
    const [selectedProfileId, setSelectedProfileId] =
        useState<ConnectionUser["id"] | null>(null);

    const selectedPreviewProfile = useMemo(
        () =>
            selectedProfileId !== null
                ? getConnectionPreviewProfile(selectedProfileId)
                : null,
        [selectedProfileId]
    );

    return (
        <>
            <ProfilePreviewDialog
                isOpen={selectedPreviewProfile !== null}
                onOpenChange={(open) => {
                    if (!open) setSelectedProfileId(null);
                }}
                profile={selectedPreviewProfile}
                mode="public-preview"
            />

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
                        isLoading={isIncomingLoading}
                        actionRequestId={actionRequestId}
                        onAction={onRequestAction}
                        onViewProfile={setSelectedProfileId}
                    />

                    <ConnectionRequestsSection
                        title="Outgoing requests"
                        emptyMessage="No outgoing requests"
                        requests={outgoingRequests}
                        actionRequestId={actionRequestId}
                        onAction={onRequestAction}
                        onViewProfile={setSelectedProfileId}
                    />
                </TabsContent>

                <TabsContent value="connections">
                    <CurrentConnectionsSection
                        connections={connections}
                        onAction={onConnectionAction}
                        onViewProfile={setSelectedProfileId}
                    />
                </TabsContent>
            </Tabs>
        </>
    );
}
