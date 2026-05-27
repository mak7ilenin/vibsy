package com.example.web.media;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("app.media")
public record MediaProperties(String uploadDir) {
}
