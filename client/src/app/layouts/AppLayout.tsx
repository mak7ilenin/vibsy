import { useState } from "react";
import { Outlet } from "react-router";
import { Toaster } from "@/shared/ui/sonner";

import LoginDialog from "@/features/auth/ui/LoginDialog";
import AppBackground from "@/widgets/background/AppBackground";

export default function AppLayout() {
    const [loginOpen, setLoginOpen] = useState(false);

    return (
        <>
            <AppBackground />
            <Toaster />

            <LoginDialog
                isOpen={loginOpen}
                onOpenChange={setLoginOpen}
            />

            <Outlet context={{ openLogin: () => setLoginOpen(true) }} />
        </>
    );
}