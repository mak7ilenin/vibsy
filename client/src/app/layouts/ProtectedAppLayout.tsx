import { Outlet, useOutletContext } from "react-router";

import type { AppOutletContext } from "@/app/layouts/RootLayout";
import useGlobalChatNotifications from "@/features/chats/lib/useGlobalChatNotifications";
import useGlobalPresenceUpdates from "@/features/chats/lib/useGlobalPresenceUpdates";

export default function ProtectedAppLayout() {
    const context = useOutletContext<AppOutletContext>();

    useGlobalChatNotifications();
    useGlobalPresenceUpdates();

    return <Outlet context={context} />;
}
