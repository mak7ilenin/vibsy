package com.example.web.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.jwt.cookie")
public record JwtCookieProperties(String name, boolean secure, String sameSite) {
    public JwtCookieProperties {
        if (name == null || name.isBlank())
            name = "access_token";
        if (sameSite == null || sameSite.isBlank())
            sameSite = "Lax";
    }
}
