import { useAuth } from "@/app/providers/auth";

import ChatLayout from "./ChatLayout";

export default function ChatsView() {
    const { user } = useAuth();

    if (!user) return null;

    return <ChatLayout authUserId={user.id} />;
}
