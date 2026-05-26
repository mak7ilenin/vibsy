package com.example.web.chat;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface MessageRepository extends JpaRepository<Message, Long> {

    // Get messages for a chat, paginated and ordered oldest first
    Page<Message> findByChatIdOrderByCreatedAtAsc(Long chatId, Pageable pageable);

    // Count unread messages in a chat that weren't sent by the current user
    long countByChatIdAndIsReadFalseAndSenderIdNot(Long chatId, Long userId);

    // Get the most recent message in chat
    Optional<Message> findFirstByChatIdOrderByCreatedAtDesc(Long chatId);
}