package com.example.web.user;

import com.example.web.auth.ErrorResponse;
import com.example.web.profile.ProfileService;
import com.example.web.profile.dto.BioResponse;
import com.example.web.profile.dto.PublicProfileResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

@Tag(
        name = "Users",
        description = "Read user-facing data by id when permitted (recommended, pending connection, or connected)")
@RestController
public class UserResourceController {

    private final ProfileService profileService;

    public UserResourceController(ProfileService profileService) {
        this.profileService = profileService;
    }

    @Operation(
            summary = "Public user card",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Allowed view",
                            content = @Content(schema = @Schema(implementation = UserSummaryResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "404",
                            description = "User does not exist or is not visible to the caller",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping("/users/{id}")
    public UserSummaryResponse getUser(
            @Parameter(
                            name = "id",
                            description = "Target user id",
                            in = ParameterIn.PATH,
                            required = true,
                            schema = @Schema(type = "integer", format = "int64"))
                    @PathVariable("id")
                    Long id,
            Authentication authentication) {
        Long viewerId = Long.parseLong(authentication.getName());
        return profileService.getUserSummary(viewerId, id);
    }

    @Operation(
            summary = "About-me style profile fields",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Allowed view",
                            content = @Content(schema = @Schema(implementation = PublicProfileResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "404",
                            description = "User does not exist or is not visible to the caller",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping("/users/{id}/profile")
    public PublicProfileResponse getProfile(
            @Parameter(
                            name = "id",
                            description = "Target user id",
                            in = ParameterIn.PATH,
                            required = true,
                            schema = @Schema(type = "integer", format = "int64"))
                    @PathVariable("id")
                    Long id,
            Authentication authentication) {
        Long viewerId = Long.parseLong(authentication.getName());
        return profileService.getPublicProfile(viewerId, id);
    }

    @Operation(
            summary = "Biographical / matching fields",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Allowed view",
                            content = @Content(schema = @Schema(implementation = BioResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "404",
                            description = "User does not exist or is not visible to the caller",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping("/users/{id}/bio")
    public BioResponse getBio(
            @Parameter(
                            name = "id",
                            description = "Target user id",
                            in = ParameterIn.PATH,
                            required = true,
                            schema = @Schema(type = "integer", format = "int64"))
                    @PathVariable("id")
                    Long id,
            Authentication authentication) {
        Long viewerId = Long.parseLong(authentication.getName());
        return profileService.getBio(viewerId, id);
    }
}
