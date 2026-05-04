package com.example.web.auth;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "JWT token returned after successful login")
public record AuthResponse(
        Long id,
        String email,
        String token,
        String tokenType) {
}
