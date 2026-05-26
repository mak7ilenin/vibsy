import { useState } from "react";
import { MapPinIcon } from "lucide-react";

import { getAge } from "@/entities/profile/lib";
import { formatConnectedDate } from "../lib/formatConnectedDate";
import type { Connection, CurrentConnectionAction } from "@/features/connections/model/types";

import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/card";

import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import ConnectionActionDialog from "./ConnectionActionDialog";
import ConnectionCardActions from "./ConnectionCardActions";

type CurrentConnectionCardProps = {
    connection: Connection;
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
    onViewProfile: (userId: Connection["user"]["id"]) => void;
};

export default function CurrentConnectionCard({
    connection,
    onAction,
    onViewProfile,
}: CurrentConnectionCardProps) {
    const [isDisconnectDialogOpen, setIsDisconnectDialogOpen] = useState(false);

    const { user } = connection;
    const age = getAge(user.birthDate);

    return (
        <>
            <Card
                size="sm"
                className="flex-row flex-wrap items-center gap-4 sm:flex-nowrap"
            >
                <button
                    type="button"
                    onClick={() => onViewProfile(user.id)}
                    className={cn(
                        "flex min-w-0 flex-1 items-center gap-4 rounded-xl text-left",
                        "transition-colors hover:bg-muted/40",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    )}
                >
                    <ProfileAvatar
                        src={user.avatar}
                        firstName={user.firstName}
                        gender={user.gender}
                        online={user.online}
                        size="lg"
                    />

                    <div className="min-w-0 flex-1">
                        <h2 className="truncate text-base font-semibold hover:underline">
                            {user.firstName}, {age}
                        </h2>

                        <p className="mt-1! flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                            <MapPinIcon className="size-4 shrink-0" />
                            <span className="truncate">{user.location.name}</span>
                        </p>

                        <p className="mt-1! text-xs text-muted-foreground">
                            Connected since {formatConnectedDate(connection.createdAt)}
                        </p>
                    </div>
                </button>

                <ConnectionCardActions
                    connection={connection}
                    onAction={onAction}
                    setIsDisconnectDialogOpen={setIsDisconnectDialogOpen}
                />
            </Card>

            <ConnectionActionDialog
                isOpen={isDisconnectDialogOpen}
                onOpenChange={setIsDisconnectDialogOpen}
                onAction={onAction}
                connection={connection}
            />
        </>
    );
}