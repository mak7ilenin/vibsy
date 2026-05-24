package com.example.web.profile.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import java.util.List;

@Schema(description = "Partial update for /me/bio (null or omitted fields are left unchanged)")
@JsonIgnoreProperties(ignoreUnknown = true)
public record PatchMeBioRequest(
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
        List<String> interests) {
}
