package com.example.web.profile.dto;

import com.example.web.profile.Gender;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User id plus location label, about text, and gender visible to other users (no coordinates)")
public record PublicProfileResponse(
        @Schema(description = "User id") Long id,
        @Schema(nullable = true) String location,
        @Schema(nullable = true) String aboutMe,
        @Schema(nullable = true) Gender gender,
        @Schema(description = "True when required profile and bio fields are filled") boolean profileCompleted) {
}
