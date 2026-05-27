import { useEffect, useMemo } from "react";

import { useMarkChatMessagesAsRead } from "../api/mutations";
import { useChatMessages, useUnreadMessagesCount } from "../api/queries";
import type { ChatViewModel } from "../model/types";

export function useChatMessagesView(
    chat: ChatViewModel | null,
    authUserId?: number
) {
    const chatId = chat?.chat.id ?? null;

    const messagesQuery = useChatMessages(chatId);
    const unreadCountQuery = useUnreadMessagesCount(chatId);
    const markAsReadMutation = useMarkChatMessagesAsRead(authUserId);

    const messages = useMemo(
        () =>
            [...(messagesQuery.data?.pages ?? [])]
                .sort((a, b) => a.number - b.number)
                .flatMap((page) => page.content),
        [messagesQuery.data]
    );

    useEffect(() => {
        if (!chatId || !authUserId || !messagesQuery.isSuccess) return;

        const hasUnreadIncomingMessages = messages.some(
            (message) => message.senderId !== authUserId && !message.isRead
        );

        if (!hasUnreadIncomingMessages || markAsReadMutation.isPending) return;

        markAsReadMutation.mutate(chatId);
    }, [
        authUserId,
        chatId,
        markAsReadMutation,
        messages,
        messagesQuery.isSuccess,
    ]);

    return {
        chatId,
        messages,
        messagesQuery,
        unreadCount: unreadCountQuery.data ?? chat?.chat.unreadCount ?? 0,
    };
}
