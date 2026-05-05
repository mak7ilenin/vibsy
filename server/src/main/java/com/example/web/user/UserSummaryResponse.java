package com.example.web.user;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User card: id, display name, and profile picture URL (no email)")
public record UserSummaryResponse(
        @Schema(description = "User id") Long id,
        @Schema(description = "Display name from profile (first name)", nullable = true) String name,
        @Schema(description = "Profile picture URL", nullable = true) String pictureUrl) {
}
