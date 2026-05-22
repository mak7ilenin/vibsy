import type { AuthUser } from "@/app/providers/auth";
import { api } from "@/shared/api/client";

import type {
    ChatDto,
    ChatMessageDto,
    PageDto,
    SendChatMessagePayload,
} from "../model/types";

export function getChats() {
    return api<ChatDto[]>("/chats", {
        method: "GET",
    });
}

export function getChatMessages(
    chatId: number,
    params: { page?: number; size?: number } = {}
) {
    const searchParams = new URLSearchParams({
        page: String(params.page ?? 0),
        size: String(params.size ?? 20),
    });

    return api<PageDto<ChatMessageDto>>(
        `/chats/${chatId}/messages?${searchParams.toString()}`,
        {
            method: "GET",
        }
    );
}

export function sendChatMessage(
    chatId: number,
    payload: SendChatMessagePayload
) {
    return api<ChatMessageDto>(`/chats/${chatId}/messages`, {
        method: "POST",
        bodyJson: payload,
    });
}

export function getUnreadMessagesCount(chatId: number) {
    return api<number>(`/chats/${chatId}/messages/unread`, {
        method: "GET",
    });
}

export function getOrCreateChat(otherUserId: number) {
    return api<ChatDto>(`/chats/${otherUserId}`, {
        method: "POST",
    });
}

export function getChatUserSummary(userId: number) {
    return api<AuthUser>(`/users/${userId}`, {
        method: "GET",
    });
}
