import {
    MessageCircleIcon,
    MoreHorizontalIcon,
    UnlinkIcon,
} from "lucide-react";

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Button } from "@/shared/ui/button";

import type { Connection, CurrentConnectionAction } from "../model/types";

type ConnectionCardActionsProps = {
    connection: Connection;
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
    setIsDisconnectDialogOpen: (open: boolean) => void;
}

export default function ConnectionCardActions({
    connection,
    onAction,
    setIsDisconnectDialogOpen
}: ConnectionCardActionsProps) {
    return (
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
    );
}
