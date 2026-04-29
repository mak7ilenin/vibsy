package com.example.web.user;

public record CurrentUserResponse(
        Long id,
        String email) {

    public static CurrentUserResponse from(User user) {
        return new CurrentUserResponse(user.getId(), user.getEmail());
    }
}
