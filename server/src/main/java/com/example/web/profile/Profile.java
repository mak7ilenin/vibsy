package com.example.web.profile;

import com.example.web.user.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.Instant;
import java.time.LocalDate;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Setter(AccessLevel.NONE)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    @Setter(AccessLevel.NONE)
    private User user;

    @Column(name = "first_name")
    private String firstName;

    @Column(name = "about_me", columnDefinition = "TEXT")
    private String aboutMe;

    @Column(name = "picture_url", length = 1024)
    private String pictureUrl;

    @Column(name = "location")
    private String location;

    @Column(name = "latitude")
    private Double latitude;

    @Column(name = "longitude")
    private Double longitude;

    @Column(name = "max_radius_km")
    private Integer maxRadiusKm;

    @Column(name = "birth_date")
    private LocalDate birthDate;

    @Column(name = "online", nullable = false)
    private boolean online = false;

    @Column(name = "gender", length = 32)
    private Gender gender;

    @Column(name = "looking_for", length = 32)
    private String lookingFor;

    @Column(name = "looking_for_age_min")
    private Integer lookingForAgeMin;

    @Column(name = "looking_for_age_max")
    private Integer lookingForAgeMax;

    @Column(name = "relationship_type", length = 32)
    private String relationshipType;

    @Column(name = "smoking", length = 32)
    private String smoking;

    @Column(name = "drinking", length = 32)
    private String drinking;

    @Column(name = "activity_level", length = 32)
    private String activityLevel;

    @Column(name = "sleep_schedule", length = 32)
    private String sleepSchedule;

    @Column(name = "vibe", length = 32)
    private String vibe;

    @Column(name = "cortisol", length = 32)
    private String cortisol;

    @Column(name = "conversation_hook", columnDefinition = "TEXT")
    private String conversationHook;

    @Column(name = "online", nullable = false)
    private boolean online;

    @Column(name = "profile_completed", nullable = false)
    private boolean profileCompleted;

    @Column(name = "created_at", nullable = false, updatable = false)
    @Setter(AccessLevel.NONE)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    @Setter(AccessLevel.NONE)
    private Instant updatedAt;

    public Profile(User user) {
        this.user = user;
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
}
