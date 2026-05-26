import { useMemo } from "react";

import { useChatMessages, useUnreadMessagesCount } from "../api/queries";
import type { ChatViewModel } from "../model/types";

export function useChatMessagesView(chat: ChatViewModel | null) {
    const chatId = chat?.chat.id ?? null;

    const messagesQuery = useChatMessages(chatId);
    const unreadCountQuery = useUnreadMessagesCount(chatId);

    const messages = useMemo(
        () =>
            [...(messagesQuery.data?.pages ?? [])]
                .sort((a, b) => a.number - b.number)
                .flatMap((page) => page.content),
        [messagesQuery.data]
    );

    return {
        chatId,
        messages,
        messagesQuery,
        unreadCount: unreadCountQuery.data,
    };
}