import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";
import type { Connection, CurrentConnectionAction } from "../model/types";

type ConnectionActionDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    onAction: (action: CurrentConnectionAction, connection: Connection) => void;
    connection: Connection;
}

export default function ConnectionActionDialog({
    isOpen,
    onOpenChange,
    onAction,
    connection
}: ConnectionActionDialogProps) {
    const { user } = connection;

    return (
        <Dialog
            open={isOpen}
            onOpenChange={onOpenChange}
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
                            onOpenChange(false);
                        }}
                    >
                        Disconnect
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
