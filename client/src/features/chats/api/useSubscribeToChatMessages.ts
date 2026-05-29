import { useCallback, useEffect } from "react";
import { type InfiniteData, useQueryClient } from "@tanstack/react-query";

import { chatQueryKeys } from "../model/queryKeys";
import type { ChatMessageDto, PageDto } from "../model/types";
import { useChatSocket } from "./useChatSocket";

type UseSubscribeToChatMessagesParams = {
    chatId: number | null;
    authUserId: number | undefined;
    isAtBottom: boolean;
    onOwnMessageAppended?: () => void;
    onIncomingMessageAppended?: () => void;
    onUnreadIncomingMessageAppended?: (messageId: number) => void;
};

export function useSubscribeToChatMessages({
    chatId,
    authUserId,
    isAtBottom,
    onOwnMessageAppended,
    onIncomingMessageAppended,
    onUnreadIncomingMessageAppended,
}: UseSubscribeToChatMessagesParams) {
    const queryClient = useQueryClient();
    const { isConnected, subscribeToChatMessages } = useChatSocket();

    const handleMessageReceived = useCallback(
        (message: ChatMessageDto) => {
            if (chatId == null) return;

            const isOwnMessage =
                authUserId != null && message.senderId === authUserId;
            const isIncomingMessage =
                authUserId != null && message.senderId !== authUserId;
            const messageForCache =
                isIncomingMessage && isAtBottom
                    ? {
                          ...message,
                          isRead: true,
                      }
                    : message;
            let didAppendMessage = false;

            queryClient.setQueryData<InfiniteData<PageDto<ChatMessageDto>>>(
                chatQueryKeys.messages(chatId),
                (oldData) => {
                    if (!oldData) return oldData;

                    const alreadyExists = oldData.pages.some((page) =>
                        page.content.some(
                            (oldMessage) => oldMessage.id === message.id
                        )
                    );

                    if (alreadyExists) return oldData;

                    didAppendMessage = true;
                    const pages = [...oldData.pages];
                    const newestPageIndex = pages.reduce(
                        (newestIndex, page, index) =>
                            page.number > pages[newestIndex].number
                                ? index
                                : newestIndex,
                        0
                    );
                    const newestPage = pages[newestPageIndex];

                    pages[newestPageIndex] = {
                        ...newestPage,
                        content: [...newestPage.content, messageForCache],
                    };

                    return {
                        ...oldData,
                        pages,
                    };
                }
            );

            if (!didAppendMessage) return;

            if (isOwnMessage) {
                onOwnMessageAppended?.();
                return;
            }

            if (isIncomingMessage) {
                if (!isAtBottom) {
                    onUnreadIncomingMessageAppended?.(message.id);
                }

                onIncomingMessageAppended?.();
            }
        },
        [
            authUserId,
            chatId,
            isAtBottom,
            onIncomingMessageAppended,
            onOwnMessageAppended,
            onUnreadIncomingMessageAppended,
            queryClient,
        ]
    );

    useEffect(() => {
        if (!isConnected || chatId == null) return;

        const unsubscribe = subscribeToChatMessages(chatId, handleMessageReceived);

        return () => {
            unsubscribe?.();
        };
    }, [
        authUserId,
        chatId,
        handleMessageReceived,
        isConnected,
        subscribeToChatMessages,
    ]);

}
