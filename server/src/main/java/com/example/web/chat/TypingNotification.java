package com.example.web.chat;

// Payload sent when a user is typing
public record TypingNotification(
        Long chatId,
        Long senderId,
        boolean typing
) {}