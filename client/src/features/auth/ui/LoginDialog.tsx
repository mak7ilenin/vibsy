import { useState } from "react";
import { LogIn } from "lucide-react";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/shared/ui/dialog";
import { Button } from "@/shared/ui/button";

import LoginForm from "@/features/auth/ui/LoginForm";

export default function LoginDialog() {
    const [isLocked, setIsLocked] = useState(false);

    function preventCloseWhileLocked(event: Event) {
        if (isLocked) event.preventDefault();
    }

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button
                    variant="primary"
                    size="lg"
                    className="px-3.75 uppercase tracking-[0.1rem] sm:px-7"
                >
                    <span className="hidden sm:block">Sign in</span>
                    <LogIn size={18} />
                </Button>
            </DialogTrigger>

            <DialogContent
                className="sm:max-w-sm"
                showCloseButton={!isLocked}
                onPointerDownOutside={preventCloseWhileLocked}
                onEscapeKeyDown={preventCloseWhileLocked}
            >
                <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">Sign in</DialogTitle>
                    <DialogDescription>
                        Enter your email and password to sign in to your account.
                    </DialogDescription>
                </DialogHeader>

                <LoginForm onSubmittingChange={setIsLocked} />
            </DialogContent>
        </Dialog>
    );
}