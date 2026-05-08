package com.example.web.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI matchMeOpenApi() {
        return new OpenAPI()
                .info(new Info()
                        .title("match-me API")
                        .version("0.0.1")
                        .description("""
                                REST for match-me: authentication, profiles, connections, dismissals.

                                **Auth:** use `POST /auth/register` or `POST /auth/login`. Login sets an **HttpOnly** JWT cookie (`access_token` by default); \
                                use `credentials: "include"` from the browser. `Authorization: Bearer <token>` is still accepted. \
                                `POST /auth/logout` clears the cookie.

                                **Users:** `GET /users/{id}` and related paths return **404** when the user does not exist \
                                or the caller is not allowed to see that profile (same response in both cases).

                                Generic user responses never include authentication secrets (no passwords, no tokens)."""));
    }
}
