package com.example.web.chat;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/chats/{chatId}/messages")
public class MessageController {
    
    private final MessageService messageService;

    public MessageController(MessageService messageService) {
        this.messageService = messageService;
    }

    // GET /chats/{chatId}/messages?page=0&size=20 - get paginated messages
    @GetMapping
    public Page<MessageResponse> getMessages(@PathVariable Long chatId,
                                             @RequestParam(defaultValue = "0") int page,
                                             @RequestParam(defaultValue = "20") int size) {
        return messageService.getMessages(chatId, page, size);
    }

    // POST /chats/{chatId}/messages - send a message
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MessageResponse sendMessage(Authentication authentication,
                                       @PathVariable Long chatId,
                                       @RequestBody SendMessageRequest request) {
        Long userId = Long.parseLong(authentication.getName());
        return messageService.sendMessage(chatId, userId, request.content());
    }

    // GET /chats/{chatId}/messages/unread - count unread messages
    @GetMapping("/unread")
    public long countUnread(Authentication authentication,
                            @PathVariable Long chatId) {
        Long userId = Long.parseLong(authentication.getName());
        return messageService.countUnread(chatId, userId);
    }
}
