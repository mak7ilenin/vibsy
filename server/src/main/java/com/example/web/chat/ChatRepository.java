package com.example.web.chat;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ChatRepository extends JpaRepository<Chat, Long> {

    // Find all chats for a user, ordered by most recent message first
    @Query("SELECT c FROM Chat c WHERE c.user1.id = :userId OR c.user2.id = :userId ORDER BY c.updatedAt DESC")
    List<Chat> findAllByUserIdOrderByUpdatedAtDesc(@Param("userId") Long userId);

    // Find existing chat between two users (user1 always has the smaller id)
    @Query("SELECT c FROM Chat c WHERE c.user1.id = :smallerId AND c.user2.id = :largerId")
    Optional<Chat> findBetweenUsers(@Param("smallerId") Long smallerId, @Param("largerId") Long largerId);
}
