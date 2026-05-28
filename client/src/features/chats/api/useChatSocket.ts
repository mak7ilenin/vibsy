import { useCallback, useSyncExternalStore } from "react";

import { useSocket } from "@/app/providers/socket/useSocket";

import { chatSocketDestinations } from "../model/socketDestinations";
import type {
    ChatDto,
    ChatMessageDto,
    SendMessageRequest,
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

    return {
        isConnected,
        sendMessage,
        subscribeToChatMessages,
        subscribeToChatListUpdates,
    };
}
