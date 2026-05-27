package com.example.web.media;

import com.example.web.auth.ErrorResponse;
import com.example.web.profile.ProfileService;
import com.example.web.profile.dto.PublicProfileResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.nio.file.Files;
import java.nio.file.Path;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@Tag(name = "Media", description = "Profile picture upload and image serving")
@RestController
public class MediaController {

    private final MediaStorageService storageService;
    private final ProfileService profileService;

    public MediaController(MediaStorageService storageService, ProfileService profileService) {
        this.storageService = storageService;
        this.profileService = profileService;
    }

    @Operation(
            summary = "Upload profile picture",
            description = "Stores the image locally and updates the profile pictureUrl. Accepted types: jpeg, png, webp. Max size: 5 MB.",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Updated profile",
                            content = @Content(schema = @Schema(implementation = PublicProfileResponse.class))),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Invalid file type or empty file",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PostMapping(value = "/me/profile/picture", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public PublicProfileResponse uploadPicture(
            @RequestParam("file") MultipartFile file,
            Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        String pictureUrl = storageService.store(file);
        return profileService.patchPictureUrl(userId, pictureUrl);
    }

    @Operation(summary = "Serve a stored image by filename")
    @GetMapping("/media/images/{filename}")
    public ResponseEntity<Resource> serveImage(@PathVariable String filename) {
        Path file = storageService.resolve(filename);
        if (!Files.exists(file))
            return ResponseEntity.notFound().build();

        MediaType mediaType = resolveMediaType(filename);
        return ResponseEntity.ok().contentType(mediaType).body(new FileSystemResource(file));
    }

    private static MediaType resolveMediaType(String filename) {
        int dot = filename.lastIndexOf('.');
        if (dot < 0) return MediaType.APPLICATION_OCTET_STREAM;
        return switch (filename.substring(dot + 1).toLowerCase()) {
            case "jpg", "jpeg" -> MediaType.IMAGE_JPEG;
            case "png" -> MediaType.IMAGE_PNG;
            case "webp" -> MediaType.parseMediaType("image/webp");
            default -> MediaType.APPLICATION_OCTET_STREAM;
        };
    }
}
