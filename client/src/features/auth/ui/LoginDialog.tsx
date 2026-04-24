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
                className="sm:max-w-sm"
                showCloseButton={!isLocked}
                onPointerDownOutside={preventCloseWhileLocked}
                onEscapeKeyDown={preventCloseWhileLocked}
            >
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Welcome back</DialogTitle>
                    <DialogDescription>
                        Enter your email and password to continue.
                    </DialogDescription>
                </DialogHeader>

                <LoginForm onSubmittingChange={setIsLocked} />
            </DialogContent>
        </Dialog>
    );
}