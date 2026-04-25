import LoginDialog from "@/features/auth/ui/LoginDialog";
import { useState } from "react";
import { Outlet } from "react-router";
import { Toaster } from "@/shared/ui/sonner";

export default function AppLayout() {
    const [loginOpen, setLoginOpen] = useState(false);

    return (
        <>
            <Outlet context={{ openLogin: () => setLoginOpen(true) }} />

            <LoginDialog
                isOpen={loginOpen}
                onOpenChange={setLoginOpen}
            />

            <Toaster />
        </>
    );
}