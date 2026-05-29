import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { getPublicUserSummary } from "@/entities/user/api";
import { isMockMode } from "@/shared/config/env";

import {
    getOtherChatUserId,
    mapChatDtoToChatViewModel,
    mapPublicUserSummaryToChatParticipant,
} from "../lib/mappers";
import { chatQueryKeys } from "../model/queryKeys";
import type { ChatViewModel } from "../model/types";

import {
    getChatMessages,
    getChats,
    getUnreadMessagesCount,
} from "./index";
import {
    getMockChatUserSummary,
    getMockChatViewModels,
    getMockMessagesPage,
    getMockUnreadCount,
} from "./mock";

const latestMessagesPageParam = -1;
const messagesPageSize = 20;
const mockMessagesPageSize = 3;

export function useChats(authUserId: number | undefined) {
    return useQuery<ChatViewModel[]>({
        queryKey: chatQueryKeys.list(),
        queryFn: async () => {
            if (authUserId == null) {
                throw new Error("User must be authenticated.");
            }

            if (isMockMode) return getMockChatViewModels(authUserId);

            const chats = await getChats();

            return Promise.all(
                chats.map(async (chat) => {
                    const otherUserId = getOtherChatUserId(chat, authUserId);
                    const user = await getPublicUserSummary(otherUserId);

                    return mapChatDtoToChatViewModel(
                        chat,
                        mapPublicUserSummaryToChatParticipant(user)
                    );
                })
            );
        },
        enabled: authUserId != null,
    });
}

export function useChatMessages(chatId: number | null) {
    async function getMessagesPage(page: number) {
        if (chatId == null) {
            throw new Error("A chat must be selected to load messages.");
        }

        if (isMockMode) {
            return getMockMessagesPage(chatId, page, mockMessagesPageSize);
        }

        return getChatMessages(chatId, { page, size: messagesPageSize });
    }

    async function getLatestMessagesPage() {
        const firstPage = await getMessagesPage(0);

        if (firstPage.totalPages <= 1) return firstPage;

        return getMessagesPage(firstPage.totalPages - 1);
    }

    return useInfiniteQuery({
        queryKey: chatId != null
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
        enabled: chatId != null,
    });
}

export function useUnreadMessagesCount(chatId: number | null) {
    return useQuery({
        queryKey: chatId != null
            ? chatQueryKeys.unreadCount(chatId)
            : ["chats", "unread-count", "idle"],
        queryFn: async () => {
            if (chatId == null) {
                throw new Error("A chat must be selected to load unread count.");
            }

            if (isMockMode) return getMockUnreadCount(chatId);

            return getUnreadMessagesCount(chatId);
        },
        enabled: chatId != null,
    });
}

export function useChatUserSummary(userId: number | null) {
    return useQuery({
        queryKey: userId != null
            ? chatQueryKeys.userSummary(userId)
            : ["users", "summary", "idle"],
        queryFn: async () => {
            if (userId == null) throw new Error("A user id is required.");

            if (isMockMode) {
                const mockUser = getMockChatUserSummary(userId);

                if (!mockUser) {
                    throw new Error(`Mock user ${userId} was not found.`);
                }

                return mockUser;
            }

            return getPublicUserSummary(userId);
        },
        enabled: userId != null,
        staleTime: 5 * 60 * 1000,
    });
}
