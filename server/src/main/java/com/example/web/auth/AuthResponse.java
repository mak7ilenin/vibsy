package com.example.web.auth;

public record AuthResponse(
        Long id,
        String email,
        String token,
        String tokenType) {
}
