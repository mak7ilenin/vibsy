import { CheckIcon, EyeIcon, XIcon } from "lucide-react";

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
    onAction: (
        action: ConnectionRequestAction,
        request: ConnectionRequest
    ) => void;
    onViewProfile: (userId: ConnectionRequest["user"]["id"]) => void;
};

function ConnectionRequestActions({
    request,
    onAction,
    onViewProfile,
}: Pick<ConnectionRequestsSectionProps, "onAction" | "onViewProfile"> & {
    request: ConnectionRequest;
}) {
    return (
        <>
            <Button
                variant="secondary"
                size="sm"
                onClick={() => onViewProfile(request.user.id)}
            >
                <EyeIcon className="size-4" />
                View profile
            </Button>

            {request.direction === "incoming" ? (
                <>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        onClick={() => onAction("decline", request)}
                    >
                        <XIcon className="size-4" />
                    </Button>
                    <Button
                        variant="primary"
                        size="icon-sm"
                        onClick={() => onAction("accept", request)}
                    >
                        <CheckIcon className="size-4" />
                    </Button>
                </>
            ) : (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onAction("cancel", request)}
                >
                    <XIcon className="size-4" />
                    Cancel
                </Button>
            )}
        </>
    );
}

export default function ConnectionRequestsSection({
    title,
    emptyMessage,
    requests,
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

            {requests.length > 0 ? (
                <div className="grid gap-3">
                    {requests.map((request) => (
                        <ConnectionRequestCard
                            key={request.id}
                            request={request}
                            actions={
                                <ConnectionRequestActions
                                    request={request}
                                    onAction={onAction}
                                    onViewProfile={onViewProfile}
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
