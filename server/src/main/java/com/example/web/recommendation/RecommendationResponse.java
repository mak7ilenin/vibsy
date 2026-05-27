package com.example.web.recommendation;

import com.example.web.user.UserSummaryResponse;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "A single recommendation")
public record RecommendationResponse(
        Long userId,
        Double distanceKm,
        Integer matchPercentage,
        @Schema(nullable = true) UserSummaryResponse profile) {

    public static RecommendationResponse simple(Long userId) {
        return new RecommendationResponse(userId, null, null, null);
    }

    public static RecommendationResponse detailed(
            Long userId, double distanceKm, int matchPercentage, UserSummaryResponse profile) {
        return new RecommendationResponse(userId, distanceKm, matchPercentage, profile);
    }
}
