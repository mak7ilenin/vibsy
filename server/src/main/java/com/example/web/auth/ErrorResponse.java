package com.example.web.auth;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Error payload returned by the API for failed requests")
public record ErrorResponse(String message) {
}
