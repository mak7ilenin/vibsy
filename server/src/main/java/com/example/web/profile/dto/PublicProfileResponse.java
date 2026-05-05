package com.example.web.profile.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Location label and about text visible to other users (no coordinates)")
public record PublicProfileResponse(
        @Schema(nullable = true) String location, @Schema(nullable = true) String aboutMe) {
}
