package com.example.web.chat;

import com.example.web.connection.ConnectionRepository;
import com.example.web.user.User;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class MessageService {
    
    private final MessageRepository messageRepository;
    private final ChatRepository chatRepository;
    private final UserRepository userRepository;
    private final ConnectionRepository connectionRepository;

    public MessageService(MessageRepository messageRepository,
                        ChatRepository chatRepository,
                        UserRepository userRepository,
                        ConnectionRepository connectionRepository) {
        this.messageRepository = messageRepository;
        this.chatRepository = chatRepository;
        this.userRepository = userRepository;
        this.connectionRepository = connectionRepository;
    }

    // Get paginated messages for a chat (page 0 is first page)
    @Transactional(readOnly = true)
    public Page<MessageResponse> getMessages(Long chatId, Long userId, int page, int size) {
        requireParticipant(chatId, userId);

        return messageRepository
                .findByChatIdOrderByCreatedAtAsc(chatId, PageRequest.of(page, size))
                .map(MessageResponse::from);
    }

    // Send a message to a chat
    @Transactional
    public MessageResponse sendMessage(Long chatId, Long senderId, String content) {
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new IllegalArgumentException("Chat not found"));
        
        // Make sure the sender is actually part of this chat
        if (!chat.getUser1().getId().equals(senderId) &&
            !chat.getUser2().getId().equals(senderId))
            throw new IllegalArgumentException("You are not part of this chat");

        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        // Verify users are still connected
        Long user1Id = chat.getUser1().getId();
        Long user2Id = chat.getUser2().getId();
        if (!connectionRepository.areConnected(user1Id, user2Id))
            throw new IllegalStateException("You are no longer connected with this user");
        
        // Save the message
        Message message = messageRepository.save(new Message(chat, sender, content));

        // Bump the chat's updated_at so it appears first in the chat list
        chat.touch();
        chatRepository.save(chat);

        return MessageResponse.from(message);
    }

    // Count unread messages for a user in a specific chat
    @Transactional(readOnly = true)
    public long countUnread(Long chatId, Long userId) {
        requireParticipant(chatId, userId);

        return messageRepository.countByChatIdAndIsReadFalseAndSenderIdNot(chatId, userId);
    }

    // Mark all messages in a chat as read for the current user
    @Transactional
    public void markChatAsRead(Long chatId, Long userId) {
        requireParticipant(chatId, userId);

        messageRepository.markAllAsRead(chatId, userId);
    }

    private Chat requireParticipant(Long chatId, Long userId) {
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new IllegalArgumentException("Chat not found"));

        if (!chat.getUser1().getId().equals(userId) &&
            !chat.getUser2().getId().equals(userId))
            throw new IllegalArgumentException("You are not part of this chat");

        return chat;
    }
}
