package com.example.web.auth;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@Tag(
        name = "Authentication",
        description =
                "Register and login (public). Both set an HttpOnly JWT cookie; `Authorization: Bearer` is also accepted for API calls.")
@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;
    private final AuthCookieService authCookieService;

    public AuthController(AuthService authService, AuthCookieService authCookieService) {
        this.authService = authService;
        this.authCookieService = authCookieService;
    }

    @Operation(
            summary = "Register a new user",
            responses = {
                    @ApiResponse(
                            responseCode = "201",
                            description = "User registered; JWT is sent in an HttpOnly cookie (same as login)",
                            content = @Content(schema = @Schema(implementation = AuthResponse.class))),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Validation failed",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "409",
                            description = "Email already exists",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request, HttpServletResponse response) {
        LoginResult result = authService.register(request);
        response.addHeader(HttpHeaders.SET_COOKIE, authCookieService.accessTokenSetCookieHeader(result.accessToken()));
        return new AuthResponse(result.id(), result.email());
    }

    @Operation(
            summary = "Log in (JWT returned as HttpOnly cookie)",
            responses = {
                    @ApiResponse(
                            responseCode = "200",
                            description = "Authentication succeeded",
                            content = @Content(schema = @Schema(implementation = AuthResponse.class))),
                    @ApiResponse(
                            responseCode = "400",
                            description = "Validation failed",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Invalid credentials",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request, HttpServletResponse response) {
        LoginResult result = authService.login(request);
        response.addHeader(HttpHeaders.SET_COOKIE, authCookieService.accessTokenSetCookieHeader(result.accessToken()));
        return new AuthResponse(result.id(), result.email());
    }

    @Operation(summary = "Log out (clears JWT cookie)", responses = {@ApiResponse(responseCode = "204", description = "Cookie cleared")})
    @PostMapping("/logout")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void logout(HttpServletResponse response) {
        response.addHeader(HttpHeaders.SET_COOKIE, authCookieService.clearAccessTokenSetCookieHeader());
    }
}
