import { EyeIcon, MapPinIcon, MessageCircleIcon } from "lucide-react";

import { getAge } from "@/entities/profile/lib";
import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import type {
    Connection,
    CurrentConnectionAction,
} from "@/features/connections/model/types";
import { cn } from "@/shared/lib/utils";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";

type CurrentConnectionCardProps = {
    connection: Connection;
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
};

function formatConnectedDate(date: Date) {
    return new Intl.DateTimeFormat("en", {
        month: "short",
        day: "numeric",
        year: "numeric",
    }).format(date);
}

export default function CurrentConnectionCard({
    connection,
    onAction,
}: CurrentConnectionCardProps) {
    const { user } = connection;
    const age = getAge(user.birthDate);

    return (
        <Card
            size="sm"
            className="flex-row flex-wrap items-center gap-4 sm:flex-nowrap"
        >
            <div className="relative shrink-0">
                <ProfileAvatar
                    src={user.avatar}
                    firstName={user.firstName}
                    gender={user.gender}
                    size="lg"
                />
                {user.online && (
                    <span
                        aria-label="Online"
                        className="absolute bottom-0 right-0 z-10 size-3 rounded-full bg-emerald-500 ring-2 ring-background"
                    />
                )}
            </div>

            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                    <h2 className="truncate text-base font-semibold">
                        {user.firstName}, {age}
                    </h2>
                    <Badge
                        variant="secondary"
                        className="h-6 px-2.5 text-xs"
                    >
                        {user.matchPercentage}% match
                    </Badge>
                </div>

                <p className="mt-1 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                    <MapPinIcon className="size-4 shrink-0" />
                    <span className="truncate">{user.location.name}</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                    Connected since {formatConnectedDate(connection.createdAt)}
                </p>
            </div>

            <div
                className={cn(
                    "flex w-full flex-wrap gap-2",
                    "sm:ml-auto sm:w-auto sm:justify-end"
                )}
            >
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onAction("view-profile", connection)}
                >
                    <EyeIcon className="size-4" />
                    View profile
                </Button>
                <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onAction("message", connection)}
                >
                    <MessageCircleIcon className="size-4" />
                    Message
                </Button>
            </div>
        </Card>
    );
}
