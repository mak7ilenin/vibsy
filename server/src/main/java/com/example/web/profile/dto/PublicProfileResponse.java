package com.example.web.profile.dto;

import com.example.web.profile.Gender;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Location label, about text, and gender visible to other users (no coordinates)")
public record PublicProfileResponse(
        @Schema(nullable = true) String location,
        @Schema(nullable = true) String aboutMe,
        @Schema(nullable = true) Gender gender) {
}
