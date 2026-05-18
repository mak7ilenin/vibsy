import {
    MapPinIcon,
    MessageCircleIcon,
    MoreHorizontalIcon,
    UnlinkIcon,
} from "lucide-react";

import { getAge } from "@/entities/profile/lib";
import ProfileAvatar from "@/entities/profile/ui/ProfileAvatar";
import type {
    Connection,
    CurrentConnectionAction,
} from "@/features/connections/model/types";
import { cn } from "@/shared/lib/utils";
import { Button } from "@/shared/ui/button";
import { Card } from "@/shared/ui/card";
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { useState } from "react";

type CurrentConnectionCardProps = {
    connection: Connection;
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
    onViewProfile: (userId: Connection["user"]["id"]) => void;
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

                <div className="ml-auto flex items-center gap-2">
                    <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onAction("message", connection)}
                    >
                        <MessageCircleIcon className="size-4" />
                        Message
                    </Button>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon-sm" aria-label="Connection actions">
                                <MoreHorizontalIcon className="size-4" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="end">
                            <DropdownMenuItem
                                className="text-destructive focus:text-destructive"
                                onSelect={() => setIsDisconnectDialogOpen(true)}
                            >
                                <UnlinkIcon className="size-4" />
                                Disconnect
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </Card>

            <Dialog
                open={isDisconnectDialogOpen}
                onOpenChange={setIsDisconnectDialogOpen}
            >
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Disconnect from {user.firstName}?</DialogTitle>
                        <DialogDescription>
                            You will no longer be connected with this person. You can send a
                            new request later.
                        </DialogDescription>
                    </DialogHeader>

                    <DialogFooter className="pb-1.5">
                        <DialogClose asChild>
                            <Button variant="secondary">Cancel</Button>
                        </DialogClose>

                        <Button
                            variant="ghost"
                            className="text-destructive hover:text-destructive"
                            onClick={() => {
                                onAction("disconnect", connection);
                                setIsDisconnectDialogOpen(false);
                            }}
                        >
                            Disconnect
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}