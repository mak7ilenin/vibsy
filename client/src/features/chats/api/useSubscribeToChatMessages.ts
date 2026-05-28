import { useEffect } from "react";
import { type InfiniteData, useQueryClient } from "@tanstack/react-query";

import { chatQueryKeys } from "../model/queryKeys";
import type { ChatMessageDto, PageDto } from "../model/types";
import { useChatSocket } from "./useChatSocket";

export function useSubscribeToChatMessages(chatId: number | null) {
    const queryClient = useQueryClient();
    const { isConnected, subscribeToChatMessages } = useChatSocket();

    useEffect(() => {
        if (!isConnected || chatId == null) return;

        const unsubscribe = subscribeToChatMessages(chatId, (message) => {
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

                    const pages = [...oldData.pages];
                    const newestPageIndex = pages.length - 1;
                    const newestPage = pages[newestPageIndex];

                    pages[newestPageIndex] = {
                        ...newestPage,
                        content: [...newestPage.content, message],
                    };

                    return {
                        ...oldData,
                        pages,
                    };
                }
            );
        });

        return () => unsubscribe?.();

    }, [isConnected, chatId, subscribeToChatMessages, queryClient]);
}