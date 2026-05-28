import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { chatQueryKeys } from "../model/queryKeys";
import type { ChatDto, ChatViewModel } from "../model/types";

import { useChatSocket } from "./useChatSocket";

export function useSubscribeToChatList(authUserId: number | null) {
    const queryClient = useQueryClient();
    const { isConnected, subscribeToChatListUpdates } = useChatSocket();

    useEffect(() => {
        if (!isConnected || authUserId == null) return;

        const unsubscribe = subscribeToChatListUpdates(
            authUserId,
            (updatedChat: ChatDto) => {
                queryClient.setQueryData<ChatViewModel[]>(
                    chatQueryKeys.list(),
                    (oldChats = []) => {
                        const existing = oldChats.find(
                            (item) => item.chat.id === updatedChat.id
                        );

                        if (!existing) {
                            queryClient.invalidateQueries({
                                queryKey: chatQueryKeys.list(),
                            });

                            return oldChats;
                        }

                        const updatedViewModel: ChatViewModel = {
                            ...existing,
                            chat: updatedChat,
                        };

                        const withoutUpdated = oldChats.filter(
                            (item) => item.chat.id !== updatedChat.id
                        );

                        return [updatedViewModel, ...withoutUpdated];
                    }
                );
            }
        );

        return () => unsubscribe?.();
    }, [isConnected, authUserId, subscribeToChatListUpdates, queryClient]);
}
