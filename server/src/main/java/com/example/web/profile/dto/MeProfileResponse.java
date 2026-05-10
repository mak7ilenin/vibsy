package com.example.web.profile.dto;

import com.example.web.profile.Gender;
import io.swagger.v3.oas.annotations.media.Schema;
import java.time.LocalDate;

@Schema(description = "Owner view of profile including coordinates and completion flag")
public record MeProfileResponse(
        String firstName,
        String aboutMe,
        String pictureUrl,
        String location,
        Double latitude,
        Double longitude,
        Integer maxRadiusKm,
        LocalDate birthDate,
        Gender gender,
        boolean profileCompleted) {

    public static MeProfileResponse empty() {
        return new MeProfileResponse(null, null, null, null, null, null, null, null, null, false);
    }
}
