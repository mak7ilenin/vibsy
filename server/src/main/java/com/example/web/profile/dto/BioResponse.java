package com.example.web.profile.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Biographical / matching attributes")
public record BioResponse(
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
        String conversationHook) {

    public static BioResponse empty() {
        return new BioResponse(null, null, null, null, null, null, null, null, null, null, null);
    }
}
