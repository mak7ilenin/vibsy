package com.example.web.chat;

// Global noti sent to a user when they receive a message
public record ChatNotification(
        Long chatId,
        Long senderId,
        String content
) {}
