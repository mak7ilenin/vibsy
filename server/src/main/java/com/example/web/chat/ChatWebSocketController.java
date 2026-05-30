package com.example.web.chat;

import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Controller;

@Controller
public class ChatWebSocketController {
    
    private final SimpMessagingTemplate messagingTemplate;
    private final MessageService messageService;
    private final ChatService chatService;

    public ChatWebSocketController(SimpMessagingTemplate messagingTemplate, MessageService messageService, ChatService chatService) {
        this.messagingTemplate = messagingTemplate;
        this.messageService = messageService;
        this.chatService = chatService;
    }

    // Handle a new message sent via websocket
    @MessageMapping("/chat/{chatId}/send")
    public void sendMessage(
            @Payload SendMessageRequest request,
            Authentication authentication,
            @DestinationVariable Long chatId) {
        
        Long senderId = Long.parseLong(authentication.getName());

        // Save message to database
        MessageResponse saved = messageService.sendMessage(chatId, senderId, request.content());

        // Broadcast to everyone in chat
        messagingTemplate.convertAndSend("/topic/chat/" + chatId, saved);

        // Broadcast chat list update to both users
        ChatResponse updatedChat = chatService.getChatById(chatId, senderId);
        Long otherUserId = updatedChat.user1Id().equals(senderId) ? updatedChat.user2Id() : updatedChat.user1Id();
        messagingTemplate.convertAndSend("/topic/user/" + senderId + "/chats", updatedChat);
        messagingTemplate.convertAndSend("/topic/user/" + otherUserId + "/chats", updatedChat);
    
        // Broadcast global noti to recipient
        messagingTemplate.convertAndSend("/topic/user/" + otherUserId + "/notifications",
            new ChatNotification(chatId, saved.senderId(), saved.content()));
    }

    // Handle typing indicator
    @MessageMapping("/chat/{chatId}/typing")
    public void typing(
            @Payload TypingNotification notification,
            Authentication authentication,
            @DestinationVariable Long chatId) {

        Long senderId = Long.parseLong(authentication.getName());

        // Validate that the sender is part of chat
        ChatResponse chat = chatService.getChatById(chatId, senderId);
        boolean isParticipant = chat.user1Id().equals(senderId) || chat.user2Id().equals(senderId);
        if (!isParticipant)
            throw new IllegalStateException("Not authorized to send typing events to this chat");

        // Broadcast typing status 
        messagingTemplate.convertAndSend("/topic/chat/" + chatId + "/typing",
            new TypingNotification(chatId, senderId, notification.typing()));
    }
}
