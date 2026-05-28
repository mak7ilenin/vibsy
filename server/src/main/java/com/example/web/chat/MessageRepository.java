package com.example.web.chat;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface MessageRepository extends JpaRepository<Message, Long> {

    // Get messages for a chat, paginated and ordered oldest first
    Page<Message> findByChatIdOrderByCreatedAtAsc(Long chatId, Pageable pageable);

    // Count unread messages in a chat that weren't sent by the current user
    long countByChatIdAndIsReadFalseAndSenderIdNot(Long chatId, Long userId);

    // Get the most recent message in chat
    Optional<Message> findFirstByChatIdOrderByCreatedAtDesc(Long chatId);

    // Mark all unread messages in a chat as read when user opens the chat (not sent by them)
    @Modifying
    @Query("UPDATE Message m SET m.isRead = true WHERE m.chat.id = :chatId AND m.sender.id != :userId AND m.isRead = false")
    void markAllAsRead(@Param("chatId") Long chatId, @Param("userId") Long userId);
}