import { useCallback, useSyncExternalStore } from "react";

import { useSocket } from "@/app/providers/socket/useSocket";

import { chatSocketDestinations } from "../model/socketDestinations";
import type {
    ChatDto,
    ChatMessageDto,
    ChatNotificationEvent,
    ChatTypingEvent,
    PresenceUpdateEvent,
    SendMessageRequest,
    SendTypingRequest,
} from "../model/types";

export function useChatSocket() {
    const socket = useSocket();
    const isConnected = useSyncExternalStore(
        socket.subscribeToConnection,
        socket.isConnected,
        () => false
    );

    const sendMessage = useCallback((chatId: number, content: string) => {
        const body: SendMessageRequest = {
            content,
        };

        socket.publish({
            destination: chatSocketDestinations.sendMessage(chatId),
            body,
        });
    }, [socket]);

    const sendTyping = useCallback(
        (chatId: number, typing: boolean) => {
            const body: SendTypingRequest = {
                typing,
            };

            socket.publish({
                destination: chatSocketDestinations.sendTyping(chatId),
                body,
            });
        },
        [socket]
    );

    const subscribeToChatMessages = useCallback(
        (chatId: number, handler: (message: ChatMessageDto) => void) => {
            return socket.subscribe<ChatMessageDto>({
                destination: chatSocketDestinations.chatMessages(chatId),
                handler,
            });
        },
        [socket]
    );

    const subscribeToChatListUpdates = useCallback(
        (userId: number, handler: (chat: ChatDto) => void) => {
            return socket.subscribe<ChatDto>({
                destination: chatSocketDestinations.userChats(userId),
                handler,
            });
        },
        [socket]
    );

    const subscribeToTyping = useCallback(
        (chatId: number, handler: (event: ChatTypingEvent) => void) => {
            return socket.subscribe<ChatTypingEvent>({
                destination: chatSocketDestinations.chatTyping(chatId),
                handler,
            });
        },
        [socket]
    );

    const subscribeToChatNotifications = useCallback(
        (authUserId: number, handler: (event: ChatNotificationEvent) => void) => {
            return socket.subscribe<ChatNotificationEvent>({
                destination: chatSocketDestinations.chatNotifications(authUserId),
                handler,
            });
        },
        [socket]
    );

    const subscribeToPresenceUpdates = useCallback(
        (handler: (event: PresenceUpdateEvent) => void) => {
            return socket.subscribe<PresenceUpdateEvent>({
                destination: chatSocketDestinations.presence(),
                handler,
            });
        },
        [socket]
    );

    return {
        isConnected,
        sendMessage,
        sendTyping,
        subscribeToChatMessages,
        subscribeToChatListUpdates,
        subscribeToTyping,
        subscribeToChatNotifications,
        subscribeToPresenceUpdates,
    };
}
