package com.example.web.user;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Newly registered user id and email (register response only)")
public record CurrentUserResponse(
        Long id,
        String email) {

    public static CurrentUserResponse from(User user) {
        return new CurrentUserResponse(user.getId(), user.getEmail());
    }
}
