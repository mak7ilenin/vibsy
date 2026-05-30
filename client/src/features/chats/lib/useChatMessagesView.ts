import { useCallback, useMemo, useState } from "react";

import { useChatMessages, useUnreadMessagesCount } from "../api/queries";
import type { ChatViewModel } from "../model/types";
import { getFirstUnreadMessageId } from "./getMessageItems";

export function useChatMessagesView(
    chat: ChatViewModel | null,
    authUserId?: number
) {
    const chatId = chat?.chat.id ?? null;

    const messagesQuery = useChatMessages(chatId);
    const unreadCountQuery = useUnreadMessagesCount(chatId);
    const unreadCount = unreadCountQuery.data ?? chat?.chat.unreadCount ?? 0;

    const messages = useMemo(
        () =>
            [...(messagesQuery.data?.pages ?? [])]
                .sort((a, b) => a.number - b.number)
                .flatMap((page) => page.content),
        [messagesQuery.data]
    );

    const computedFirstUnreadMessageId = useMemo(() => {
        if (chatId == null || authUserId == null || !messagesQuery.isSuccess) {
            return null;
        }

        return getFirstUnreadMessageId(messages, authUserId) ?? null;
    }, [authUserId, chatId, messages, messagesQuery.isSuccess]);

    const [unreadDividerOverride, setUnreadDividerOverride] = useState<{
        chatId: number | null;
        firstUnreadMessageId: number | null;
    } | null>(null);

    const clearUnreadDivider = useCallback(() => {
        setUnreadDividerOverride({
            chatId,
            firstUnreadMessageId: null,
        });
    }, [chatId]);

    const showUnreadDividerAt = useCallback(
        (messageId: number) => {
            setUnreadDividerOverride((current) => {
                if (
                    current?.chatId === chatId &&
                    current.firstUnreadMessageId != null
                ) {
                    return current;
                }

                return {
                    chatId,
                    firstUnreadMessageId: messageId,
                };
            });
        },
        [chatId]
    );

    const firstUnreadMessageId =
        unreadDividerOverride?.chatId === chatId
            ? unreadDividerOverride.firstUnreadMessageId
            : computedFirstUnreadMessageId;

    return {
        chatId,
        messages,
        messagesQuery,
        unreadCount,
        firstUnreadMessageId,
        clearUnreadDivider,
        showUnreadDividerAt,
    };
}
