package com.example.web.media;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

@Service
public class MediaStorageService {

    static final String URL_PREFIX = "/media/images/";

    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png", "image/webp");
    private static final Map<String, String> EXTENSIONS = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp");

    private final Path imagesDir;

    public MediaStorageService(MediaProperties props) {
        this.imagesDir = Path.of(props.uploadDir()).resolve("images").toAbsolutePath().normalize();
        try {
            Files.createDirectories(imagesDir);
        } catch (IOException e) {
            throw new RuntimeException("Cannot create upload directory: " + imagesDir, e);
        }
    }

    public String store(MultipartFile file) {
        String contentType = file.getContentType();
        if (!ALLOWED_TYPES.contains(contentType))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Unsupported image type. Allowed: jpeg, png, webp");
        if (file.isEmpty())
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "File must not be empty");

        String filename = UUID.randomUUID() + EXTENSIONS.get(contentType);
        try {
            Files.copy(file.getInputStream(), imagesDir.resolve(filename));
        } catch (IOException e) {
            throw new RuntimeException("Failed to store image", e);
        }
        return URL_PREFIX + filename;
    }

    public Path resolve(String filename) {
        Path resolved = imagesDir.resolve(filename).normalize();
        if (!resolved.startsWith(imagesDir))
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid filename");
        return resolved;
    }
}
