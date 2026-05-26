package com.example.web.recommendation;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "A single recommendation")
public record RecommendationResponse(
        Long userId,
        // Null when not in detailed mode
        Double distanceKm,
        Integer matchPercentage
) {
    // Simple - just the id
    public static RecommendationResponse simple(Long userId) {
        return new RecommendationResponse(userId, null, null);
    }

    // Detailed - includes distance and match percentage
    public static RecommendationResponse detailed(Long userId, double distanceKm, int matchPercentage) {
        return new RecommendationResponse(userId, distanceKm, matchPercentage);
    }
}
