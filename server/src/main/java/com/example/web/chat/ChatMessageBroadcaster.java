package com.example.web.chat;

import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;

@Service
public class ChatMessageBroadcaster {

    private final SimpMessagingTemplate messagingTemplate;
    private final ChatService chatService;

    public ChatMessageBroadcaster(
            SimpMessagingTemplate messagingTemplate,
            ChatService chatService) {
        this.messagingTemplate = messagingTemplate;
        this.chatService = chatService;
    }

    public void broadcastMessage(Long chatId, Long senderId, MessageResponse saved) {
        ChatResponse updatedChat = chatService.getChatById(chatId, senderId);
        Long otherUserId = updatedChat.user1Id().equals(senderId)
                ? updatedChat.user2Id()
                : updatedChat.user1Id();

        messagingTemplate.convertAndSend("/topic/chat/" + chatId, saved);
        messagingTemplate.convertAndSend("/topic/user/" + senderId + "/chats", updatedChat);
        messagingTemplate.convertAndSend("/topic/user/" + otherUserId + "/chats", updatedChat);
        messagingTemplate.convertAndSend(
                "/topic/user/" + otherUserId + "/notifications",
                new ChatNotification(chatId, saved.senderId(), saved.content()));
    }
}
