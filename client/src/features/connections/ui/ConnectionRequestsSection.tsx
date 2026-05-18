import { CheckIcon, XIcon } from "lucide-react";

import type {
    ConnectionRequest,
    ConnectionRequestAction,
} from "@/features/connections/model/types";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

import ConnectionRequestCard from "./ConnectionRequestCard";

type ConnectionRequestsSectionProps = {
    title: string;
    emptyMessage: string;
    requests: ConnectionRequest[];
    isLoading?: boolean;
    actionRequestId?: ConnectionRequest["id"] | null;
    onAction: (
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) => void;
    onViewProfile: (userId: ConnectionRequest["user"]["id"]) => void;
};

function ConnectionRequestActions({
    request,
    onAction,
    actionRequestId,
}: Pick<ConnectionRequestsSectionProps, "onAction"> & {
    request: ConnectionRequest;
    actionRequestId?: ConnectionRequest["id"] | null;
}) {
    const isActionPending = actionRequestId === request.id;

    if (request.direction === "incoming") {
        return (
            <>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    disabled={isActionPending}
                    aria-label={`Decline ${request.user.firstName}'s request`}
                    onClick={() => onAction("decline", request)}
                >
                    <XIcon className="size-4" />
                </Button>

                <Button
                    variant="primary"
                    size="icon-sm"
                    disabled={isActionPending}
                    aria-label={`Accept ${request.user.firstName}'s request`}
                    onClick={() => onAction("accept", request)}
                >
                    <CheckIcon className="size-4" />
                </Button>
            </>
        );
    }

    return (
        <Button
            variant="ghost"
            size="sm"
            disabled={isActionPending}
            onClick={() => onAction("cancel", request)}
        >
            <XIcon className="size-4" />
            Cancel
        </Button>
    );
}

export default function ConnectionRequestsSection({
    title,
    emptyMessage,
    requests,
    isLoading,
    actionRequestId,
    onAction,
    onViewProfile,
}: ConnectionRequestsSectionProps) {
    return (
        <section className="space-y-4">
            <div>
                <h1 className="font-heading text-2xl font-semibold tracking-normal">
                    {title}
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {requests.length} pending
                </p>
            </div>

            {isLoading ? (
                <Card className="items-center justify-center border-dashed py-10 text-center">
                    <p className="text-sm font-medium text-muted-foreground">
                        Loading requests...
                    </p>
                </Card>
            ) : requests.length > 0 ? (
                <div className="grid gap-3">
                    {requests.map((request) => (
                        <ConnectionRequestCard
                            key={request.id}
                            request={request}
                            onViewProfile={onViewProfile}
                            actions={
                                <ConnectionRequestActions
                                    request={request}
                                    onAction={onAction}
                                    actionRequestId={actionRequestId}
                                />
                            }
                        />
                    ))}
                </div>
            ) : (
                <Card className="items-center justify-center border-dashed py-10 text-center">
                    <p className="text-sm font-medium text-muted-foreground">
                        {emptyMessage}
                    </p>
                </Card>
            )}
        </section>
    );
}