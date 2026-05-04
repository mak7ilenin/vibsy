package com.example.web.chat;

import java.time.Instant;

// What gets sent back to the frontend for each message
public record MessageResponse(
        Long id,
        Long chatId,
        Long senderId,
        String content,
        boolean isRead,
        Instant createdAt
) {
    public static MessageResponse from(Message message) {
        return new MessageResponse(
                message.getId(),
                message.getChat().getId(),
                message.getSender().getId(),
                message.getContent(),
                message.isRead(),
                message.getCreatedAt()
        );
    }
}