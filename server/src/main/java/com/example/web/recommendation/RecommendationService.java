package com.example.web.recommendation;

import com.example.web.connection.ConnectionRepository;
import com.example.web.dismissal.DismissalRepository;
import com.example.web.profile.Profile;
import com.example.web.profile.ProfileInterestRepository;
import com.example.web.profile.ProfileRepository;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserSummaryResponse;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RecommendationService {
    
    private static final int MAX_RECOMMENDATIONS = 10;

    private final ProfileRepository profileRepository;
    private final ConnectionRepository connectionRepository;
    private final DismissalRepository dismissalRepository;
    private final ProfileInterestRepository profileInterestRepository;

    public RecommendationService(
            ProfileRepository profileRepository,
            ConnectionRepository connectionRepository,
            DismissalRepository dismissalRepository,
            ProfileInterestRepository profileInterestRepository) {
        this.profileRepository = profileRepository;
        this.connectionRepository = connectionRepository;
        this.dismissalRepository = dismissalRepository;
        this.profileInterestRepository = profileInterestRepository;
    }

    @Transactional(readOnly = true)
    public List<RecommendationResponse> getRecommendations(Long userId, boolean detailed) {
        Profile currentProfile = profileRepository.findByUserId(userId)
                .filter(Profile::isProfileCompleted)
                .orElseThrow(() -> new UserNotFoundException("Complete your profile before viewing recommendations"));
        return buildRecommendations(currentProfile, detailed);
    }

    @Transactional(readOnly = true)
    public boolean isRecommendedTo(Long viewerUserId, Long targetUserId) {
        if (viewerUserId.equals(targetUserId))
            return false;
        return profileRepository.findByUserId(viewerUserId)
                .filter(Profile::isProfileCompleted)
                .map(profile -> buildRecommendations(profile, false).stream()
                        .anyMatch(r -> r.userId().equals(targetUserId)))
                .orElse(false);
    }

    private List<RecommendationResponse> buildRecommendations(Profile currentProfile, boolean detailed) {
        Long userId = currentProfile.getUser().getId();

        // Get ids of users already connected or with pending requests
        Set<Long> excludedUserIds = connectionRepository.findAllByUserId(userId)
                .stream()
                .flatMap(c -> java.util.stream.Stream.of(
                       c.getRequester().getId(),
                       c.getReceiver().getId()))
                .filter(id -> !id.equals(userId))
                .collect(Collectors.toSet());
                    
        // Add dismissed user ids
        dismissalRepository.findAllByUserId(userId)
                .forEach(d -> excludedUserIds.add(d.getDismissed().getId()));

        // Add cuurent user themselves 
        excludedUserIds.add(userId);

        // Max possible score for percentage calc
        final int MAX_SCORE = 80;

        return profileRepository.findAll()
                .stream()
                .filter(Profile::isProfileCompleted) // Only completed profiles
                .filter(p -> !excludedUserIds.contains(p.getUser().getId())) // Exclude self, connected, dismissed
                .filter(p -> isWithinRadius(currentProfile, p)) // Must be within radius of current user
                .filter(p -> genderCompatible(currentProfile, p)) // Gender preference must match both ways
                .filter(p -> ageCompatible(currentProfile, p)) // Age range must match both ways
                // Score and sort highest score first
                .sorted(Comparator.comparingInt(
                        (Profile p) -> score(currentProfile, p)).reversed())
                // Max 10 recommendations
                .limit(MAX_RECOMMENDATIONS)
                .map(p -> {
                    if (!detailed)
                        return RecommendationResponse.simple(p.getUser().getId());
                    double distance = haversineKm(
                            currentProfile.getLatitude(), currentProfile.getLongitude(),
                            p.getLatitude(), p.getLongitude());
                    int matchPct = (int) Math.round((score(currentProfile, p) / (double) MAX_SCORE) * 100);
                    UserSummaryResponse profile = new UserSummaryResponse(
                            p.getUser().getId(),
                            p.getFirstName(),
                            p.getPictureUrl(),
                            p.getLocation(),
                            p.getAboutMe(),
                            p.getGender(),
                            p.isOnline(),
                            p.isProfileCompleted());
                    return RecommendationResponse.detailed(p.getUser().getId(), distance, matchPct, profile);
                })
                .toList();
    }

    // Calculate distance between two profiles (Haversine)
    private boolean isWithinRadius(Profile a, Profile b) {
        if (a.getLatitude() == null || a.getLongitude() == null
                || b.getLatitude() == null || b.getLongitude() == null)
            return false;

        double distanceKm = haversineKm(
                a.getLatitude(), a.getLongitude(),
                b.getLatitude(), b.getLongitude());

        // Both users' radius must be satisfied
        int radiusA = a.getMaxRadiusKm() != null ? a.getMaxRadiusKm() : 0;
        int radiusB = b.getMaxRadiusKm() != null ? b.getMaxRadiusKm() : 0;

        return distanceKm <= radiusA && distanceKm <= radiusB;
    }

    // Haversine
    private double haversineKm(double lat1, double lon1, double lat2, double lon2) {
        final int EARTH_RADIUS_KM = 6371;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        return EARTH_RADIUS_KM * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    }

    // Check gender preference compatibility both ways
    private boolean genderCompatible(Profile a, Profile b) {
        if (a.getLookingFor() == null || b.getLookingFor() == null)
            return true;
        if (a.getGender() == null || b.getGender() == null)
            return true;

        String genderA = a.getGender().getValue(); // male
        String genderB = b.getGender().getValue(); // female

        // Check A's preference matches B's gender
        boolean aWantsB = a.getLookingFor().equals("both") || a.getLookingFor().equals(genderB);
        // Check B's preference matches A's gender
        boolean bWantsA = b.getLookingFor().equals("both") || b.getLookingFor().equals(genderA);

        return aWantsB && bWantsA;
    }

    // Check age range compatibility both ways
    private boolean ageCompatible(Profile a, Profile b) {
        if (a.getBirthDate() == null || b.getBirthDate() == null)
            return true;

        int ageA = calculateAge(a.getBirthDate());
        int ageB = calculateAge(b.getBirthDate());

        // A's age must be within B's preferred range and vice versa
        boolean aInBRange = b.getLookingForAgeMin() == null || b.getLookingForAgeMax() == null
                || (ageA >= b.getLookingForAgeMin() && ageA <= b.getLookingForAgeMax());
        boolean bInARange = a.getLookingForAgeMin() == null || a.getLookingForAgeMax() == null
                || (ageB >= a.getLookingForAgeMin() && ageB <= a.getLookingForAgeMax());

        return aInBRange && bInARange;
    }

    private int calculateAge(LocalDate birthDate) {
        return LocalDate.now().getYear() - birthDate.getYear();
    }

    // Score two profiles based on how much they have in common
    // Each matching data point adds points (max possible score 80)
    private int score(Profile a, Profile b) {
        int score = 0;

        // Relationship type match (20 points)
        if (matches(a.getRelationshipType(), b.getRelationshipType()))
            score += 20;

        // Vibe match (15 points)
        if (matches(a.getVibe(), b.getVibe()))
            score += 15;

        // Activity level match (10 points)
        if (matches(a.getActivityLevel(), b.getActivityLevel()))
            score += 10;

        // Sleep schedule match (5 points)
        if (matches(a.getSleepSchedule(), b.getSleepSchedule()))
            score += 5;

        // Smoking compatibility (5 points)
        if (matches(a.getSmoking(), b.getSmoking()))
            score += 5;

        // Drinking compatibility (5 points)
        if (matches(a.getDrinking(), b.getDrinking()))
            score += 5;

        // Shared interests (10 points per shared interest, max 20)
        score += scoreInterests(a, b);

        return score;
    }

    private boolean matches(String a, String b) {
        if (a == null || b == null)
            return false;
        return a.equalsIgnoreCase(b);
    }

    private int scoreInterests(Profile a, Profile b) {
        List<String> interestsA = profileInterestRepository.findAllByProfileId(a.getId())
            .stream().map(pi -> pi.getInterest().getName()).toList();
        List<String> interestsB = profileInterestRepository.findAllByProfileId(b.getId())
            .stream().map(pi -> pi.getInterest().getName()).toList();
        long shared = interestsA.stream().filter(interestsB::contains).count();
        return (int) Math.min(shared * 10, 20);
    }

}
