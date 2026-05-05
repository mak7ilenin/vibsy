package com.example.web.chat;

import com.example.web.user.User;
import jakarta.persistence.*;
import java.time.Instant;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(
    name = "chats",
    uniqueConstraints = @UniqueConstraint(columnNames = {"user1_id", "user2_id"})
)
public class Chat {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Always the user with the smaller id (enforces on chat per pair)
    @ManyToOne(optional = false)
    @JoinColumn(name = "user1_id", nullable = false)
    private User user1;

    // Always the user with the larger id
    @ManyToOne(optional = false)
    @JoinColumn(name = "user2_id", nullable = false)
    private User user2;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    // Updated every time a new message is sent
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    public Chat(User user1, User user2) {
        this.user1 = user1;
        this.user2 = user2;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null)
            createdAt = Instant.now();
        updatedAt = Instant.now();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = Instant.now();
    }

    // Called when a new message is sent to bump the updated_at timestamp
    public void touch() { this.updatedAt = Instant.now(); }
}
