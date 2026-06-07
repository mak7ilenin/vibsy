package com.example.web.chat;

import com.example.web.connection.ConnectionRepository;
import com.example.web.profile.ProfileRepository;
import com.example.web.user.User;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ChatService {
    
    private final ChatRepository chatRepository;
    private final UserRepository userRepository;
    private final MessageRepository messageRepository;
    private final ConnectionRepository connectionRepository;
    private final ProfileRepository profileRepository;

    public ChatService(
            ChatRepository chatRepository,
            UserRepository userRepository,
            MessageRepository messageRepository,
            ConnectionRepository connectionRepository,
            ProfileRepository profileRepository) {
        this.chatRepository = chatRepository;
        this.userRepository = userRepository;
        this.messageRepository = messageRepository;
        this.connectionRepository = connectionRepository;
        this.profileRepository = profileRepository;
    }

    // Get or create a chat between two users
    // Only possible if they are connected (controller)
    @Transactional
    public ChatResponse getOrCreateChat(Long currentUserId, Long otherUserId) {
        if (currentUserId.equals(otherUserId))
            throw new IllegalArgumentException("Cannot chat with yourself");

        if (!connectionRepository.areConnected(currentUserId, otherUserId))
            throw new IllegalStateException("You are not connected with this user");

        // Enforce user1 always has the smaller id
        Long smallerId = Math.min(currentUserId, otherUserId);
        Long largerId = Math.max(currentUserId, otherUserId);

        // Return existing chat if it exists
        return chatRepository.findBetweenUsers(smallerId, largerId)
                .map(chat -> toChatResponse(chat, currentUserId))
                .orElseGet(() -> {
                    // Otherwise create a new one
                    User user1 = userRepository.findById(smallerId)
                            .orElseThrow(() -> new UserNotFoundException("User not found"));
                    User user2 = userRepository.findById(largerId)
                            .orElseThrow(() -> new UserNotFoundException("User not found"));
                    Chat saved = chatRepository.save(new Chat(user1, user2));
                    return toChatResponse(saved, currentUserId);
                });
    }

    // Get all chats for the current user (sorted by most recent)
    @Transactional(readOnly = true)
    public List<ChatResponse> getChats(Long userId) {
        return chatRepository.findAllByUserIdOrderByUpdatedAtDesc(userId)
                .stream()
                .map(chat -> toChatResponse(chat, userId))
                .toList();
    }

    @Transactional(readOnly = true)
    public ChatResponse getChatById(Long chatId, Long currentUserId) {
        Chat chat = chatRepository.findById(chatId)
                .orElseThrow(() -> new IllegalArgumentException("Chat not found"));
        return toChatResponse(chat, currentUserId);
    }

    // Build ChatResponse with lastMessage and unreadCount
    private ChatResponse toChatResponse(Chat chat, Long currentUserId) {
        // Get last message content
        String lastMessage = messageRepository
                .findFirstByChatIdOrderByCreatedAtDesc(chat.getId())
                .map(Message::getContent)
                .orElse(null);
        
        // Count unread messages not sent by current user
        long unreadCount = messageRepository
                .countByChatIdAndIsReadFalseAndSenderIdNot(chat.getId(), currentUserId);

        boolean canMessage = connectionRepository.areConnected(
            chat.getUser1().getId(), chat.getUser2().getId());

        Long participantId = chat.getUser1().getId().equals(currentUserId)
                ? chat.getUser2().getId()
                : chat.getUser1().getId();
        ChatResponse.ChatParticipantResponse participant = profileRepository
                .findByUserId(participantId)
                .map(profile -> new ChatResponse.ChatParticipantResponse(
                        participantId,
                        profile.getFirstName(),
                        profile.getPictureUrl(),
                        profile.getLocation(),
                        profile.getGender(),
                        profile.isOnline()))
                .orElseGet(() -> new ChatResponse.ChatParticipantResponse(
                        participantId,
                        null,
                        null,
                        null,
                        null,
                        false));

        return ChatResponse.from(chat, lastMessage, unreadCount, canMessage, participant);
    }
}
