package com.example.web.connection;

import com.example.web.user.User;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
    name = "connections",
    uniqueConstraints = @UniqueConstraint(columnNames = {"requester_id", "receiver_id"})
)
public class Connection {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The user who sent the connection request
    @ManyToOne(optional = false)
    @JoinColumn(name = "requester_id", nullable = false)
    private User requester;

    // The user who received the connection request
    @ManyToOne(optional = false)
    @JoinColumn(name = "receiver_id", nullable = false)
    private User receiver;

    // Can be pending, accepted or rejected
    @Column(nullable = false)
    private String status;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    // Tracks when the status last changed
    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Connection() {}

    public Connection(User requester, User receiver) {
        this.requester = requester;
        this.receiver = receiver;
        this.status = "pending"; // Always starts at pending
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

    public Long getId() { return id; }
    public User getRequester() { return requester; }
    public User getReceiver() { return receiver; }
    public String getStatus() { return status; }
    public Instant getCreatedAt() { return createdAt; }
    public Instant getUpdatedAt() { return updatedAt; }

    // Used by the service to change status to accepted or rejected
    public void setStatus(String status) { this.status = status; }
}
