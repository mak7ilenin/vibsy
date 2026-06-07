import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { useAuth } from "@/app/providers/auth";
import type { PublicUserSummary } from "@/entities/user/model/types";
import { connectionQueryKeys } from "@/features/connections/api/queryKeys";
import type { ConnectionsData } from "@/features/connections/model/types";
import type { ProfilePreviewData } from "@/features/profile-preview/model/types";

import { chatQueryKeys } from "../model/queryKeys";
import type { ChatViewModel } from "../model/types";
import { useChatSocket } from "./useChatSocket";

export default function useGlobalPresenceUpdates() {
    const { user } = useAuth();
    const authUserId = user?.id;
    const queryClient = useQueryClient();
    const { isConnected, subscribeToPresenceUpdates } = useChatSocket();

    useEffect(() => {
        if (!isConnected) return;

        const unsubscribe = subscribeToPresenceUpdates(({ userId, online }) => {
            queryClient.setQueryData<ChatViewModel[]>(
                chatQueryKeys.list(),
                (oldChats) =>
                    oldChats?.map((item) =>
                        item.participant.id === userId
                            ? {
                                ...item,
                                participant: {
                                    ...item.participant,
                                    online,
                                },
                            }
                            : item
                    )
            );

            queryClient.setQueryData<PublicUserSummary>(
                chatQueryKeys.userSummary(userId),
                (oldUser) =>
                    oldUser
                        ? {
                            ...oldUser,
                            online,
                        }
                        : oldUser
            );

            queryClient.setQueryData<ProfilePreviewData>(
                ["profile-preview", userId],
                (oldProfile) =>
                    oldProfile
                        ? {
                            ...oldProfile,
                            online,
                        }
                        : oldProfile
            );

            if (authUserId != null) {
                queryClient.setQueryData<ConnectionsData>(
                    connectionQueryKeys.summary(authUserId),
                    (oldData) => {
                        if (!oldData) return oldData;

                        const updateUser = <
                            T extends { user: { id: number; online: boolean } },
                        >(
                            item: T
                        ): T =>
                            item.user.id === userId
                                ? {
                                    ...item,
                                    user: {
                                        ...item.user,
                                        online,
                                    },
                                }
                                : item;

                        return {
                            ...oldData,
                            incomingRequests:
                                oldData.incomingRequests.map(updateUser),
                            outgoingRequests:
                                oldData.outgoingRequests.map(updateUser),
                            connections: oldData.connections.map(updateUser),
                        };
                    }
                );
            }
        });

        return () => unsubscribe?.();
    }, [authUserId, isConnected, queryClient, subscribeToPresenceUpdates]);
}
