package com.example.web.profile.dto;

import com.example.web.profile.Gender;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

@Schema(description = "Full profile data")
public record PublicProfileResponse(
        @Schema(description = "User id") Long id,
        String firstName,
        String aboutMe,
        String pictureUrl,
        String location,
        Double latitude,
        Double longitude,
        Integer maxRadiusKm,
        LocalDate birthDate,
        Gender gender,
        boolean online,
        boolean profileCompleted) {

    public static PublicProfileResponse empty(Long userId) {
        return new PublicProfileResponse(userId, null, null, null, null, null, null, null, null, null, false, false);
    }
}
