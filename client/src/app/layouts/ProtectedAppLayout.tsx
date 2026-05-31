import { Outlet, useOutletContext } from "react-router";

import type { AppOutletContext } from "@/app/layouts/RootLayout";
import useGlobalChatNotifications from "@/features/chats/lib/useGlobalChatNotifications";

export default function ProtectedAppLayout() {
    const context = useOutletContext<AppOutletContext>();

    useGlobalChatNotifications();

    return <Outlet context={context} />;
}
