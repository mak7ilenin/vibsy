package com.example.web.chat;

// Payload broadcast when a user goes online or offline
public record PresenceUpdate(
        Long userId,
        boolean online
) {}
