import { useCallback, useEffect, useRef } from "react";
import { type InfiniteData, useQueryClient } from "@tanstack/react-query";

import { chatQueryKeys } from "../model/queryKeys";
import type { ChatMessageDto, PageDto } from "../model/types";
import { useChatSocket } from "../lib/useChatSocket";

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
    const latestStateRef = useRef({
        authUserId,
        isAtBottom,
        onOwnMessageAppended,
        onIncomingMessageAppended,
        onUnreadIncomingMessageAppended,
    });

    useEffect(() => {
        latestStateRef.current = {
            authUserId,
            isAtBottom,
            onOwnMessageAppended,
            onIncomingMessageAppended,
            onUnreadIncomingMessageAppended,
        };
    }, [
        authUserId,
        isAtBottom,
        onIncomingMessageAppended,
        onOwnMessageAppended,
        onUnreadIncomingMessageAppended,
    ]);

    const handleMessageReceived = useCallback(
        (message: ChatMessageDto) => {
            if (chatId == null) return;

            const {
                authUserId: currentAuthUserId,
                isAtBottom: currentIsAtBottom,
                onIncomingMessageAppended: currentOnIncomingMessageAppended,
                onOwnMessageAppended: currentOnOwnMessageAppended,
                onUnreadIncomingMessageAppended:
                    currentOnUnreadIncomingMessageAppended,
            } = latestStateRef.current;
            const isOwnMessage =
                currentAuthUserId != null && message.senderId === currentAuthUserId;
            const isIncomingMessage =
                currentAuthUserId != null && message.senderId !== currentAuthUserId;
            const messageForCache =
                isIncomingMessage && currentIsAtBottom
                    ? {
                        ...message,
                        isRead: true,
                    }
                    : message;
            let didAppendMessage = false;
            let shouldReloadMessages = false;

            queryClient.setQueryData<InfiniteData<PageDto<ChatMessageDto>>>(
                chatQueryKeys.messages(chatId),
                (oldData) => {
                    if (!oldData) {
                        shouldReloadMessages = true;
                        return oldData;
                    }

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

            if (shouldReloadMessages) {
                queryClient.invalidateQueries({
                    queryKey: chatQueryKeys.messages(chatId),
                });
            }

            if (!didAppendMessage) return;

            if (isOwnMessage) {
                currentOnOwnMessageAppended?.();
                return;
            }

            if (isIncomingMessage) {
                if (!currentIsAtBottom) {
                    currentOnUnreadIncomingMessageAppended?.(message.id);
                }

                currentOnIncomingMessageAppended?.();
            }
        },
        [chatId, queryClient]
    );

    useEffect(() => {
        if (!isConnected || chatId == null) return;

        const unsubscribe = subscribeToChatMessages(chatId, handleMessageReceived);

        return () => {
            unsubscribe?.();
        };
    }, [
        chatId,
        handleMessageReceived,
        isConnected,
        subscribeToChatMessages,
    ]);

}
