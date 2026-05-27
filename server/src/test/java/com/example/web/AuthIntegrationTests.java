package com.example.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Map;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.ObjectMapper;

@Import(TestcontainersConfiguration.class)
@SpringBootTest(properties = {
        "app.jwt.secret=ZGV2LXRlc3Qtc2VjcmV0LWZvci1tYXRjaC1tZS10aGF0LWlzLWxvbmctZW5vdWdo",
        "app.jwt.expiration=PT1H"
})
@AutoConfigureMockMvc
class AuthIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void registerCreatesUserStoresBcryptHashAndSetsJwtCookie() throws Exception {
        MvcResult registered = mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "alice@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.email").value("alice@example.com"))
                .andReturn();

        Cookie regCookie = registered.getResponse().getCookie("access_token");
        assertThat(regCookie).isNotNull();
        assertThat(regCookie.isHttpOnly()).isTrue();
        assertThat(regCookie.getValue()).isNotBlank();

        mockMvc.perform(get("/me").cookie(regCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.email").doesNotExist())
                .andExpect(jsonPath("$.profileCompleted").value(false));

        String passwordHash = jdbcTemplate.queryForObject(
                "select password_hash from users where email = ?",
                String.class,
                "alice@example.com");

        assertThat(passwordHash).startsWith("$2");
    }

    @Test
    void registerRejectsDuplicateEmail() throws Exception {
        String payload = objectMapper.writeValueAsString(Map.of(
                "email", "duplicate@example.com",
                "password", "super-secret-password"));

        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isConflict());
    }

    @Test
    void loginSetsHttpOnlyCookieAndMeAcceptsCookieOrBearer() throws Exception {
        MvcResult registered = mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "bob@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isCreated())
                .andReturn();

        Cookie regCookie = registered.getResponse().getCookie("access_token");
        assertThat(regCookie).isNotNull();
        assertThat(regCookie.isHttpOnly()).isTrue();
        assertThat(regCookie.getValue()).isNotBlank();

        mockMvc.perform(get("/me").cookie(regCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.firstName").value(nullValue()))
                .andExpect(jsonPath("$.pictureUrl").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        MvcResult loginResult = mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "bob@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.email").value("bob@example.com"))
                .andReturn();

        Cookie authCookie = loginResult.getResponse().getCookie("access_token");
        assertThat(authCookie).isNotNull();
        assertThat(authCookie.isHttpOnly()).isTrue();
        assertThat(authCookie.getValue()).isNotBlank();

        mockMvc.perform(get("/me").cookie(authCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.firstName").value(nullValue()))
                .andExpect(jsonPath("$.pictureUrl").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        mockMvc.perform(get("/api/profile").cookie(authCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.firstName").value(nullValue()))
                .andExpect(jsonPath("$.pictureUrl").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        mockMvc.perform(get("/me")
                        .header("Authorization", "Bearer " + authCookie.getValue()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.firstName").value(nullValue()))
                .andExpect(jsonPath("$.pictureUrl").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));
    }

    @Test
    void loginRejectsInvalidCredentials() throws Exception {
        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "charlie@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isCreated());

        mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "charlie@example.com",
                                "password", "wrong-password"))))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid email or password"));
    }

    @Test
    void meRequiresAuthentication() throws Exception {
        mockMvc.perform(get("/me"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void meRejectsMalformedBearerToken() throws Exception {
        mockMvc.perform(get("/me")
                        .header("Authorization", "Bearer definitely-not-a-jwt"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid token"));
    }

    @Test
    void meRejectsMalformedCookieToken() throws Exception {
        Cookie bad = new Cookie("access_token", "definitely-not-a-jwt");
        mockMvc.perform(get("/me").cookie(bad))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.message").value("Invalid token"));
    }

    @Test
    void logoutClearsCookie() throws Exception {
        MvcResult registered = mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "eve@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isCreated())
                .andReturn();

        Cookie accessCookie = registered.getResponse().getCookie("access_token");
        assertThat(accessCookie).isNotNull();

        MvcResult logoutResult = mockMvc.perform(post("/auth/logout")).andExpect(status().isNoContent()).andReturn();

        Cookie cleared = logoutResult.getResponse().getCookie("access_token");
        assertThat(cleared).isNotNull();
        assertThat(cleared.getMaxAge()).isZero();
        assertThat(cleared.getValue()).isBlank();
    }

    @Test
    void loginIgnoresInvalidBearerHeaderBecauseEndpointIsPublic() throws Exception {
        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "dana@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isCreated());

        MvcResult loginResult = mockMvc.perform(post("/auth/login")
                        .header("Authorization", "Bearer definitely-not-a-jwt")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", "dana@example.com",
                                "password", "super-secret-password"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("dana@example.com"))
                .andReturn();

        Cookie setCookie = loginResult.getResponse().getCookie("access_token");
        assertThat(setCookie).isNotNull();
        assertThat(setCookie.getValue()).isNotBlank().isNotEqualTo("definitely-not-a-jwt");
    }

    @Test
    void openApiDocumentsBearerSecuritySchemeForMeEndpoint() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.components.securitySchemes.bearerAuth.scheme").value("bearer"))
                .andExpect(jsonPath("$.paths['/me'].get.security[0].bearerAuth").isArray())
                .andExpect(jsonPath("$.paths['/api/profile'].get.security[0].bearerAuth").isArray());
    }
}
