import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { isMockMode } from "@/shared/config/env";

import type { ChatDto, SendChatMessagePayload } from "../model/types";
import { chatQueryKeys } from "../model/queryKeys";

import { getOrCreateChat, sendChatMessage } from "./index";
import { sendMockChatMessage } from "./mock";
import { getErrorMessage } from "@/shared/api/errors";

export function useSendChatMessage(chatId: number | null, authUserId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: SendChatMessagePayload) => {
            if (!chatId) throw new Error("A chat must be selected before sending.");
            if (isMockMode) {
                return sendMockChatMessage(chatId, authUserId, payload.content);
            }

            return sendChatMessage(chatId, payload);
        },
        onSuccess: async () => {
            if (!chatId) return;

            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: chatQueryKeys.messages(chatId),
                }),
                queryClient.invalidateQueries({
                    queryKey: chatQueryKeys.unreadCount(chatId),
                }),
                queryClient.invalidateQueries({
                    queryKey: chatQueryKeys.list(),
                }),
            ]);
        },
    });
}

export function useOpenOrCreateChat() {
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: getOrCreateChat,
        onSuccess: async (chat: ChatDto) => {
            await queryClient.invalidateQueries({
                queryKey: chatQueryKeys.list()
            });
            
            navigate('/chats/' + chat.id);
        },
        onError: (error) => {
            toast.error('Failed to open the chat. ' + getErrorMessage(error));
        }
    });
}
