package com.example.web.auth;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "User id and email after login (JWT is sent in an HttpOnly cookie)")
public record AuthResponse(Long id, String email) {
}
