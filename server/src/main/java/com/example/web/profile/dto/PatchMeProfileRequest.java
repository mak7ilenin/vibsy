package com.example.web.profile.dto;

import com.example.web.profile.Gender;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import java.time.LocalDate;

@Schema(description = "Partial update for /me/profile (null or omitted fields are left unchanged)")
@JsonIgnoreProperties(ignoreUnknown = true)
public record PatchMeProfileRequest(
        String firstName,
        String aboutMe,
        String pictureUrl,
        String location,
        @DecimalMin("-90.0") @DecimalMax("90.0") Double latitude,
        @DecimalMin("-180.0") @DecimalMax("180.0") Double longitude,
        Integer maxRadiusKm,
        LocalDate birthDate,
        @Schema(
                        allowableValues = {
                            "male",
                            "female",
                            "non_binary",
                            "other",
                            "prefer_not_to_say"
                        })
                Gender gender) {
}
