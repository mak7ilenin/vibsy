package com.example.web.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "app")
public record AllowedOriginsProperties(List<String> allowedOrigins) {
    public AllowedOriginsProperties {
        if (allowedOrigins == null || allowedOrigins.isEmpty()) {
            allowedOrigins = List.of(
                    "http://localhost:5173",
                    "http://localhost",
                    "https://*.ngrok-free.dev"
            );
        }
    }

    public String[] asArray() {
        return allowedOrigins.toArray(String[]::new);
    }
}
