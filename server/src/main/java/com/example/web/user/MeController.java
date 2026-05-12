package com.example.web.user;

import com.example.web.auth.ErrorResponse;
import com.example.web.profile.ProfileService;
import com.example.web.profile.dto.BioResponse;
import com.example.web.profile.dto.MeProfileResponse;
import com.example.web.profile.dto.PatchMeBioRequest;
import com.example.web.profile.dto.PatchMeProfileRequest;
import com.example.web.profile.dto.PublicProfileResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

@Tag(
        name = "Profile (me)",
        description =
                "GET /me, /me/profile, /me/bio mirror GET /users/{id} for self; PATCH returns full owner profile/bio for edits")
@RestController
public class MeController {

    private final ProfileService profileService;

    public MeController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @Operation(
            summary = "Current user summary (same shape as GET /users/{id})",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Summary",
                            content = @Content(schema = @Schema(implementation = UserSummaryResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping({"/me", "/api/profile"})
    public UserSummaryResponse me(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return profileService.getUserSummary(userId, userId);
    }

    @Operation(
            summary = "My public profile (same shape as GET /users/{id}/profile)",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Location, about text, and gender (no coordinates)",
                            content = @Content(schema = @Schema(implementation = PublicProfileResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping("/me/profile")
    public PublicProfileResponse meProfile(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return profileService.getPublicProfile(userId, userId);
    }

    @Operation(
            summary = "My biographical / matching fields",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Bio fields used for recommendations",
                            content = @Content(schema = @Schema(implementation = BioResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping("/me/bio")
    public BioResponse meBio(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return profileService.getBio(userId, userId);
    }

    @Operation(
            summary = "Update my profile fields",
            description = "Partial update: only included JSON fields are applied (others unchanged).",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Updated profile",
                            content = @Content(schema = @Schema(implementation = MeProfileResponse.class))),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Validation failed",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PatchMapping("/me/profile")
    public MeProfileResponse patchMeProfile(
            Authentication authentication, @Valid @RequestBody PatchMeProfileRequest body) {
        Long userId = Long.parseLong(authentication.getName());
        return profileService.patchMeProfile(userId, body);
    }

    @Operation(
            summary = "Update my bio / matching fields",
            description = "Partial update: only included JSON fields are applied (others unchanged).",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Updated bio",
                            content = @Content(schema = @Schema(implementation = BioResponse.class))),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Validation failed",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PatchMapping("/me/bio")
    public BioResponse patchMeBio(Authentication authentication, @Valid @RequestBody PatchMeBioRequest body) {
        Long userId = Long.parseLong(authentication.getName());
        return profileService.patchMeBio(userId, body);
    }
}
