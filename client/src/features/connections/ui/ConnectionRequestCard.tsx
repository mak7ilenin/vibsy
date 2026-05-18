import { MapPinIcon } from "lucide-react";
import type { ReactNode } from "react";

import { getAge } from "@/entities/profile/lib";
import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import type { ConnectionRequest } from "@/features/connections/model/types";
import { cn } from "@/shared/lib/utils";
import { Card } from "@/shared/ui/card";

type ConnectionRequestCardProps = {
    request: ConnectionRequest;
    actions: ReactNode;
    onViewProfile: (userId: ConnectionRequest["user"]["id"]) => void;
};

export default function ConnectionRequestCard({
    request,
    actions,
    onViewProfile,
}: ConnectionRequestCardProps) {
    const { user } = request;
    const age = getAge(user.birthDate);

    return (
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
                <div className="relative shrink-0">
                    <ProfileAvatar
                        src={user.avatar}
                        firstName={user.firstName}
                        gender={user.gender}
                        online={user.online}
                        size="lg"
                    />
                </div>

                <div className="min-w-0 flex-1">
                    <h2 className="truncate text-base font-semibold hover:underline">
                        {user.firstName}, {age}
                    </h2>

                    <p className="mt-1 flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
                        <MapPinIcon className="size-4 shrink-0" />
                        <span className="truncate">{user.location.name}</span>
                    </p>
                </div>
            </button>

            <div
                className={cn(
                    "flex w-full flex-wrap gap-2",
                    "sm:ml-auto sm:w-auto sm:justify-end"
                )}
            >
                {actions}
            </div>
        </Card>
    );
}