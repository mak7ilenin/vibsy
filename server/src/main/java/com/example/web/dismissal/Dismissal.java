package com.example.web.dismissal;

import com.example.web.user.User;
import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(
    name = "dismissals",
    uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "dismissed_id"})
)
public class Dismissal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The user who dismissed someone
    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // The user who was dismissed from recommendations
    @ManyToOne(optional = false)
    @JoinColumn(name = "dismissed_id", nullable = false)
    private User dismissed;

    // When the dismissal happened (set once, never changes)
    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    protected Dismissal() {}

    public Dismissal(User user, User dismissed) {
        this.user = user;
        this.dismissed = dismissed;
    }

    @PrePersist
    void onCreate() {
        if (createdAt == null)
            createdAt = Instant.now();
    }

    public Long getId() { return id; }
    public User getUser() { return user; }
    public User getDismissed() { return dismissed; }
    public Instant getCreatedAt() { return createdAt; }    
}
