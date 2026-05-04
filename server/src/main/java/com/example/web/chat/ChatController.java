package com.example.web.chat;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/chats")
public class ChatController {
    
    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    // GET /chats - get all chats for the logged in user (most recent first)
    @GetMapping
    public List<ChatResponse> getChats(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return chatService.getChats(userId);
    }

    // POST /chats/{otherUserId} - get or create a chat with another user
    @PostMapping("/{otherUserId}")
    public ChatResponse getOrCreateChat(Authentication authentication,
                                        @PathVariable Long otherUserId) {
        Long userId = Long.parseLong(authentication.getName());
        return chatService.getOrCreateChat(userId, otherUserId);
    }
}
