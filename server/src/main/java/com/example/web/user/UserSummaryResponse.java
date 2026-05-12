package com.example.web.user;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User card: id, display name, profile picture URL, and onboarding completion (no email)")
public record UserSummaryResponse(
        @Schema(description = "User id") Long id,
        @Schema(description = "Display name from profile (first name)", nullable = true) String name,
        @Schema(description = "Profile picture URL", nullable = true) String pictureUrl,
        @Schema(description = "True when required profile and bio fields are filled") boolean profileCompleted) {
}
