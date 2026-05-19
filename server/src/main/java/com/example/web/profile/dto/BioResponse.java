package com.example.web.profile.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;

@Schema(description = "User id plus biographical / matching attributes")
public record BioResponse(
        @Schema(description = "User id") Long id,
        String lookingFor,
        Integer lookingForAgeMin,
        Integer lookingForAgeMax,
        String relationshipType,
        String smoking,
        String drinking,
        String activityLevel,
        String sleepSchedule,
        String vibe,
        String cortisol,
        String conversationHook,
        List<Long> interestIds,
        @Schema(description = "True when required profile and bio fields are filled") boolean profileCompleted) {

    public static BioResponse empty(Long userId) {
        return new BioResponse(
                userId, null, null, null, null, null, null, null, null, null, null, null, List.of(), false);
    }
}
