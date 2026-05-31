import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router";

import { useAuth } from "@/app/providers/auth";
import { getPublicUserSummary } from "@/entities/user/api";
import type { PublicUserSummary } from "@/entities/user/model/types";
import { isMockMode } from "@/shared/config/env";

import { getMockChatUserSummary } from "../api/mock";
import { chatQueryKeys } from "../model/queryKeys";
import type { ChatNotificationEvent, ChatViewModel } from "../model/types";
import { useChatSocket } from "./useChatSocket";
import { getSelectedChatId } from "./getSelectedChatId";
import { mapPublicUserSummaryToChatParticipant } from "./mappers";
import { showNewMessageToast } from "./showNewMessageToast";

async function getSenderSummary(senderId: number) {
    if (isMockMode) {
        const mockUser = getMockChatUserSummary(senderId);

        if (!mockUser) {
            throw new Error(`Mock user ${senderId} was not found.`);
        }

        return mockUser;
    }

    return getPublicUserSummary(senderId);
}

export default function useGlobalChatNotifications() {
    const { isAuthenticated, isLoading, user } = useAuth();
    const queryClient = useQueryClient();
    const navigate = useNavigate();
    const location = useLocation();
    const { isConnected, subscribeToChatNotifications } = useChatSocket();

    useEffect(() => {
        if (isLoading) return;
        if (!isAuthenticated) return;
        if (!user?.profileCompleted) return;
        if (!isConnected) return;

        const authUserId = user.id;
        const activeChatId = location.pathname.startsWith("/chats/")
            ? getSelectedChatId(location.pathname.split("/").at(-1))
            : null;

        let isMounted = true;

        async function handleNotification(event: ChatNotificationEvent) {
            if (event.senderId === authUserId) return;

            const isViewingSameChat = activeChatId === event.chatId;
            if (isViewingSameChat) return;

            let sender: PublicUserSummary;

            try {
                sender = await queryClient.ensureQueryData({
                    queryKey: chatQueryKeys.userSummary(event.senderId),
                    queryFn: () => getSenderSummary(event.senderId),
                    staleTime: 5 * 60 * 1000,
                });
            } catch {
                queryClient.invalidateQueries({
                    queryKey: chatQueryKeys.list(),
                });
                return;
            }

            if (!isMounted) return;

            queryClient.setQueryData<ChatViewModel[]>(
                chatQueryKeys.list(),
                (oldChats) => {
                    if (!oldChats) return oldChats;

                    const existing = oldChats.find(
                        (item) => item.chat.id === event.chatId
                    );

                    if (!existing) {
                        queryClient.invalidateQueries({
                            queryKey: chatQueryKeys.list(),
                        });

                        return oldChats;
                    }

                    const updatedChat: ChatViewModel = {
                        ...existing,
                        participant:
                            existing.participant ??
                            mapPublicUserSummaryToChatParticipant(sender),
                        chat: {
                            ...existing.chat,
                            lastMessage: event.content,
                            unreadCount: (existing.chat.unreadCount ?? 0) + 1,
                            updatedAt: new Date().toISOString(),
                        },
                    };

                    return [
                        updatedChat,
                        ...oldChats.filter(
                            (item) => item.chat.id !== event.chatId
                        ),
                    ];
                }
            );

            showNewMessageToast({
                sender,
                messageContent: event.content,
                onClick: () => navigate(`/chats/${event.chatId}`),
            });
        }

        const unsubscribe = subscribeToChatNotifications(authUserId, (event) => {
            void handleNotification(event);
        });

        return () => {
            isMounted = false;
            unsubscribe?.();
        };
    }, [
        isLoading,
        isAuthenticated,
        user,
        isConnected,
        location.pathname,
        navigate,
        queryClient,
        subscribeToChatNotifications,
    ]);
}
