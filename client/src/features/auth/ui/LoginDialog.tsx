import { useState } from "react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/shared/ui/dialog";

import LoginForm from "@/features/auth/ui/LoginForm";

type LoginDialogProps = {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
}

export default function LoginDialog({ isOpen, onOpenChange }: LoginDialogProps) {
    const [isLocked, setIsLocked] = useState(false);

    function handleOpenChange(open: boolean) {
        if (isLocked) return;
        onOpenChange(open);
    }

    function preventCloseWhileLocked(event: Event) {
        if (isLocked) event.preventDefault();
    }

    return (
        <Dialog open={isOpen} onOpenChange={handleOpenChange}>
            <DialogContent
                className="sm:max-w-sm gap-3"
                showCloseButton={!isLocked}
                onPointerDownOutside={preventCloseWhileLocked}
                onEscapeKeyDown={preventCloseWhileLocked}
            >
                <DialogHeader>
                    <DialogTitle>Welcome back</DialogTitle>
                    <DialogDescription>
                        Enter your email and password to continue.
                    </DialogDescription>
                </DialogHeader>

                <LoginForm
                    onLockChange={setIsLocked}
                    onClose={() => onOpenChange(false)}
                />
            </DialogContent>
        </Dialog>
    );
}