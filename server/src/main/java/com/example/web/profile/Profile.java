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

@Entity
@Table(name = "profiles")
public class Profile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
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

    @Column(name = "profile_completed", nullable = false)
    private boolean profileCompleted;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    protected Profile() {
    }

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

    public Long getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getAboutMe() {
        return aboutMe;
    }

    public void setAboutMe(String aboutMe) {
        this.aboutMe = aboutMe;
    }

    public String getPictureUrl() {
        return pictureUrl;
    }

    public void setPictureUrl(String pictureUrl) {
        this.pictureUrl = pictureUrl;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    public Integer getMaxRadiusKm() {
        return maxRadiusKm;
    }

    public void setMaxRadiusKm(Integer maxRadiusKm) {
        this.maxRadiusKm = maxRadiusKm;
    }

    public LocalDate getBirthDate() {
        return birthDate;
    }

    public void setBirthDate(LocalDate birthDate) {
        this.birthDate = birthDate;
    }

    public String getLookingFor() {
        return lookingFor;
    }

    public void setLookingFor(String lookingFor) {
        this.lookingFor = lookingFor;
    }

    public Integer getLookingForAgeMin() {
        return lookingForAgeMin;
    }

    public void setLookingForAgeMin(Integer lookingForAgeMin) {
        this.lookingForAgeMin = lookingForAgeMin;
    }

    public Integer getLookingForAgeMax() {
        return lookingForAgeMax;
    }

    public void setLookingForAgeMax(Integer lookingForAgeMax) {
        this.lookingForAgeMax = lookingForAgeMax;
    }

    public String getRelationshipType() {
        return relationshipType;
    }

    public void setRelationshipType(String relationshipType) {
        this.relationshipType = relationshipType;
    }

    public String getSmoking() {
        return smoking;
    }

    public void setSmoking(String smoking) {
        this.smoking = smoking;
    }

    public String getDrinking() {
        return drinking;
    }

    public void setDrinking(String drinking) {
        this.drinking = drinking;
    }

    public String getActivityLevel() {
        return activityLevel;
    }

    public void setActivityLevel(String activityLevel) {
        this.activityLevel = activityLevel;
    }

    public String getSleepSchedule() {
        return sleepSchedule;
    }

    public void setSleepSchedule(String sleepSchedule) {
        this.sleepSchedule = sleepSchedule;
    }

    public String getVibe() {
        return vibe;
    }

    public void setVibe(String vibe) {
        this.vibe = vibe;
    }

    public String getCortisol() {
        return cortisol;
    }

    public void setCortisol(String cortisol) {
        this.cortisol = cortisol;
    }

    public String getConversationHook() {
        return conversationHook;
    }

    public void setConversationHook(String conversationHook) {
        this.conversationHook = conversationHook;
    }

    public boolean isProfileCompleted() {
        return profileCompleted;
    }

    public void setProfileCompleted(boolean profileCompleted) {
        this.profileCompleted = profileCompleted;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }
}
