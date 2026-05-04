package com.example.web.profile.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

@Schema(description = "Partial update for /me/profile (null or omitted fields are left unchanged)")
@JsonIgnoreProperties(ignoreUnknown = true)
public record PatchMeProfileRequest(
        String firstName,
        String aboutMe,
        String pictureUrl,
        String location,
        Double latitude,
        Double longitude,
        Integer maxRadiusKm,
        LocalDate birthDate) {
}
