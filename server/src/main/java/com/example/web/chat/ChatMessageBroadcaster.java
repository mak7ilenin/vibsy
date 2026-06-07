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
        ChatResponse senderChat = chatService.getChatById(chatId, senderId);
        Long otherUserId = senderChat.user1Id().equals(senderId)
                ? senderChat.user2Id()
                : senderChat.user1Id();
        ChatResponse recipientChat = chatService.getChatById(chatId, otherUserId);

        messagingTemplate.convertAndSend("/topic/chat/" + chatId, saved);
        messagingTemplate.convertAndSend("/topic/user/" + senderId + "/chats", senderChat);
        messagingTemplate.convertAndSend("/topic/user/" + otherUserId + "/chats", recipientChat);
        messagingTemplate.convertAndSend(
                "/topic/user/" + otherUserId + "/notifications",
                new ChatNotification(chatId, saved.senderId(), saved.content()));
    }
}
