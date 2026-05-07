package com.example.web.auth;

import com.example.web.config.JwtCookieProperties;
import com.example.web.config.JwtProperties;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Component;

@Component
public class AuthCookieService {

    private final JwtProperties jwtProperties;
    private final JwtCookieProperties cookieProperties;

    public AuthCookieService(JwtProperties jwtProperties, JwtCookieProperties cookieProperties) {
        this.jwtProperties = jwtProperties;
        this.cookieProperties = cookieProperties;
    }

    public String accessTokenSetCookieHeader(String token) {
        return accessTokenCookie(token).toString();
    }

    public String clearAccessTokenSetCookieHeader() {
        return clearAccessTokenCookie().toString();
    }

    private ResponseCookie accessTokenCookie(String token) {
        return ResponseCookie.from(cookieProperties.name(), token)
                .httpOnly(true)
                .secure(cookieProperties.secure())
                .path("/")
                .maxAge(jwtProperties.expiration())
                .sameSite(cookieProperties.sameSite())
                .build();
    }

    private ResponseCookie clearAccessTokenCookie() {
        return ResponseCookie.from(cookieProperties.name(), "")
                .httpOnly(true)
                .secure(cookieProperties.secure())
                .path("/")
                .maxAge(0)
                .sameSite(cookieProperties.sameSite())
                .build();
    }
}
