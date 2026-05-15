package com.example.web.recommendation;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "A single recommendation - only the user id is returned")
public record RecommendationResponse(Long userId) {}
