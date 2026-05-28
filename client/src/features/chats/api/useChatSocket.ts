import { useCallback } from "react";

import { useSocket } from "@/app/providers/socket/useSocket";

import { chatSocketDestinations } from "../model/socketDestinations";
import type { ChatMessageDto, SendMessageRequest } from "../model/types";

export function useChatSocket() {
    const socket = useSocket();

    const sendMessage = useCallback((chatId: number, content: string) => {
        const body: SendMessageRequest = {
            content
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

    return {
        isConnected: socket.isConnected,
        sendMessage,
        subscribeToChatMessages
    };
}