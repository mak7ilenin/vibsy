package com.example.web.user;

import com.example.web.profile.Gender;
import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User card summary")
public record UserSummaryResponse(
        @Schema(description = "User id") Long id,
        @Schema(nullable = true) String firstName,
        @Schema(nullable = true) String pictureUrl,
        @Schema(nullable = true) String location,
        @Schema(nullable = true) String aboutMe,
        @Schema(nullable = true) Gender gender,
        boolean online,
        boolean profileCompleted) {
}
