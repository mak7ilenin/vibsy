import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { mapChatDtoToEnrichedChat } from "../lib/mappers";
import { chatQueryKeys } from "../model/queryKeys";
import type { EnrichedChat, SendChatMessagePayload } from "../model/types";
import {
    getChatMessages,
    getChats,
    getChatUserSummary,
    getOrCreateChat,
    getUnreadMessagesCount,
    sendChatMessage,
} from "./index";
import {
    getMockChatUserSummary,
    getMockEnrichedChats,
    getMockMessagesPage,
    getMockUnreadCount,
    sendMockChatMessage,
} from "./mock";

const shouldUseChatMocks = import.meta.env.MODE === "mock";
const latestMessagesPageParam = -1;
const messagesPageSize = 20;

export function useChats(authUserId: number) {
    return useQuery<EnrichedChat[]>({
        queryKey: chatQueryKeys.list(),
        queryFn: async () => {
            if (shouldUseChatMocks) return getMockEnrichedChats(authUserId);

            const chats = await getChats();
            return chats.map(mapChatDtoToEnrichedChat);
        },
    });
}

export function useChatMessages(chatId: number | null) {
    async function getMessagesPage(page: number) {
        if (!chatId) throw new Error("A chat must be selected to load messages.");

        if (shouldUseChatMocks) {
            return getMockMessagesPage(chatId, page, 3);
        }

        return getChatMessages(chatId, { page, size: messagesPageSize });
    }

    async function getLatestMessagesPage() {
        const firstPage = await getMessagesPage(0);

        if (firstPage.totalPages <= 1) return firstPage;

        return getMessagesPage(firstPage.totalPages - 1);
    }

    return useInfiniteQuery({
        queryKey: chatId
            ? chatQueryKeys.messages(chatId)
            : ["chats", "messages", "idle"],
        queryFn: async ({ pageParam }) => {
            if (pageParam === latestMessagesPageParam) {
                return getLatestMessagesPage();
            }

            return getMessagesPage(pageParam);
        },
        initialPageParam: latestMessagesPageParam,
        getNextPageParam: (_lastPage, allPages) => {
            const oldestLoadedPageNumber = Math.min(
                ...allPages.map((page) => page.number)
            );

            return oldestLoadedPageNumber > 0
                ? oldestLoadedPageNumber - 1
                : undefined;
        },
        enabled: !!chatId,
    });
}

export function useUnreadMessagesCount(chatId: number | null) {
    return useQuery({
        queryKey: chatId
            ? chatQueryKeys.unreadCount(chatId)
            : ["chats", "unread-count", "idle"],
        queryFn: async () => {
            if (!chatId) throw new Error("A chat must be selected to load unread count.");
            if (shouldUseChatMocks) return getMockUnreadCount(chatId);

            return getUnreadMessagesCount(chatId);
        },
        enabled: !!chatId,
    });
}

export function useChatUserSummary(userId: number | null) {
    return useQuery({
        queryKey: userId
            ? chatQueryKeys.userSummary(userId)
            : ["users", "summary", "idle"],
        queryFn: async () => {
            if (!userId) throw new Error("A user id is required.");
            if (shouldUseChatMocks) {
                const mockUser = getMockChatUserSummary(userId);
                if (!mockUser) throw new Error(`Mock user ${userId} was not found.`);
                return mockUser;
            }

            return getChatUserSummary(userId);
        },
        enabled: !!userId,
        staleTime: 5 * 60 * 1000,
    });
}

export function useSendChatMessage(chatId: number | null, authUserId: number) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (payload: SendChatMessagePayload) => {
            if (!chatId) throw new Error("A chat must be selected before sending.");
            if (shouldUseChatMocks) {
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

export function useGetOrCreateChat() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: getOrCreateChat,
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: chatQueryKeys.list() });
        },
    });
}
