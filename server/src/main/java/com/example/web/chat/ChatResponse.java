package com.example.web.chat;

import java.time.Instant;

// What gets sent back to the frontend for each chat
public record ChatResponse(
        Long id,
        Long user1Id,
        Long user2Id,
        Instant createdAt,
        Instant updatedAt,
        String lastMessage,
        Long unreadCount,
        boolean canMessage
) {
    public static ChatResponse from(Chat chat, String lastMessage, Long unreadCount, boolean canMessage) {
        return new ChatResponse(
                chat.getId(),
                chat.getUser1().getId(),
                chat.getUser2().getId(),
                chat.getCreatedAt(),
                chat.getUpdatedAt(),
                lastMessage,
                unreadCount,
                canMessage
        );
    }
}
