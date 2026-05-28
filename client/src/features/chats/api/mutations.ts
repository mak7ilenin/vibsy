import { useNavigate } from "react-router";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { getErrorMessage } from "@/shared/api/errors";
import { isMockMode } from "@/shared/config/env";

import type { ChatDto, SendMessageRequest } from "../model/types";
import { chatQueryKeys } from "../model/queryKeys";

import {
    getOrCreateChat,
    markChatMessagesAsRead,
    sendChatMessage,
} from "./index";
import { markMockChatMessagesAsRead, sendMockChatMessage } from "./mock";

// Legacy: Real chat sending now happens through WebSocket (useChatSocket.sendMessage).
// This mutation is kept only for mock mode or backward compatibility.
// In ChatWindow, messages are sent via sendMessage(chatId, content) from useChatSocket().
export function useSendChatMessage(chatId: number | null, authUserId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: SendMessageRequest) => {
            if (!chatId) {
                throw new Error("A chat must be selected before sending.");
            }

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

export function useMarkChatMessagesAsRead(authUserId: number | undefined) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (chatId: number) => {
            if (!authUserId) {
                throw new Error("User must be authenticated.");
            }

            if (isMockMode) {
                markMockChatMessagesAsRead(chatId, authUserId);
                return;
            }

            return markChatMessagesAsRead(chatId);
        },
        onSuccess: async (_data, chatId) => {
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
                queryKey: chatQueryKeys.list(),
            });

            navigate(`/chats/${chat.id}`);
        },
        onError: (error) => {
            toast.error(`Failed to open the chat. ${getErrorMessage(error)}`);
        },
    });
}
