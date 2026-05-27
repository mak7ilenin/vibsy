package com.example.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.hamcrest.Matchers.nullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.patch;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Map;
import java.util.UUID;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;
import tools.jackson.databind.ObjectMapper;

@Import(TestcontainersConfiguration.class)
@SpringBootTest(properties = {
        "app.jwt.secret=ZGV2LXRlc3Qtc2VjcmV0LWZvci1tYXRjaC1tZS10aGF0LWlzLWxvbmctZW5vdWdo",
        "app.jwt.expiration=PT1H"
})
@AutoConfigureMockMvc
class ProfileIntegrationTests {

    private static final String PASSWORD = "super-secret-password";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void meProfileAndMeBioStartEmpty() throws Exception {
        String email = "me-profile-" + UUID.randomUUID() + "@example.com";
        long userId = registerReturningId(email);
        String token = loginToken(email);

        mockMvc.perform(get("/me/profile")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.aboutMe").value(nullValue()))
                .andExpect(jsonPath("$.location").value(nullValue()))
                .andExpect(jsonPath("$.gender").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        mockMvc.perform(get("/me/bio")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.lookingFor").value(nullValue()))
                .andExpect(jsonPath("$.vibe").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        mockMvc.perform(get("/me").header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.profileCompleted").value(false));
    }

    @Test
    void patchProfileAndBioCompletesProfile() throws Exception {
        String email = "complete-" + UUID.randomUUID() + "@example.com";
        long userId = registerReturningId(email);
        String token = loginToken(email);

        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "firstName", "Rosa",
                                "aboutMe", "Likes board games and live music",
                                "location", "Oslo",
                                "latitude", 59.91,
                                "longitude", 10.75,
                                "maxRadiusKm", 25,
                                "birthDate", "1995-06-20",
                                "gender", "female"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.firstName").value("Rosa"))
                .andExpect(jsonPath("$.profileCompleted").value(false));

        mockMvc.perform(patch("/me/bio")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "lookingFor", "both",
                                "lookingForAgeMin", 25,
                                "lookingForAgeMax", 40,
                                "relationshipType", "friendship",
                                "smoking", "no",
                                "drinking", "occasionally",
                                "activityLevel", "moderate",
                                "sleepSchedule", "flexible",
                                "vibe", "nerd"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.vibe").value("nerd"))
                .andExpect(jsonPath("$.id").value(userId));

        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.profileCompleted").value(true));

        mockMvc.perform(get("/me/profile")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.aboutMe").value("Likes board games and live music"))
                .andExpect(jsonPath("$.location").value("Oslo"))
                .andExpect(jsonPath("$.gender").value("female"))
                .andExpect(jsonPath("$.profileCompleted").value(true));

        mockMvc.perform(get("/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.firstName").value("Rosa"))
                .andExpect(jsonPath("$.pictureUrl").value(nullValue()))
                .andExpect(jsonPath("$.profileCompleted").value(true));

        mockMvc.perform(get("/me/bio")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(userId))
                .andExpect(jsonPath("$.vibe").value("nerd"))
                .andExpect(jsonPath("$.profileCompleted").value(true));
    }

    @Test
    void patchMeProfileUpdatesSummaryOnMe() throws Exception {
        String email = "summary-" + UUID.randomUUID() + "@example.com";
        String token = registerAndGetToken(email);

        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "firstName", "Kim",
                                "pictureUrl", "https://cdn.example.com/kim.webp"))))
                .andExpect(status().isOk());

        mockMvc.perform(get("/me")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.firstName").value("Kim"))
                .andExpect(jsonPath("$.pictureUrl").value("https://cdn.example.com/kim.webp"))
                .andExpect(jsonPath("$.profileCompleted").value(false));
    }

    @Test
    void usersEndpointsReturn404WhenNoRelationship() throws Exception {
        String emailA = "alone-a-" + UUID.randomUUID() + "@example.com";
        String emailB = "alone-b-" + UUID.randomUUID() + "@example.com";
        long idB = registerReturningId(emailB);
        String tokenA = registerAndGetToken(emailA);

        mockMvc.perform(get("/users/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/users/" + idB + "/profile")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/users/" + idB + "/bio")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isNotFound());
    }

    @Test
    void usersEndpointsReturn404ForMissingUserId() throws Exception {
        String token = registerAndGetToken("ghost-" + UUID.randomUUID() + "@example.com");

        mockMvc.perform(get("/users/999999999999")
                        .header("Authorization", "Bearer " + token))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.message").value("User not found"));
    }

    @Test
    void usersEndpointsVisibleWhenPendingConnection() throws Exception {
        String emailA = "pend-a-" + UUID.randomUUID() + "@example.com";
        String emailB = "pend-b-" + UUID.randomUUID() + "@example.com";
        long idA = registerReturningId(emailA);
        long idB = registerReturningId(emailB);

        String tokenA = loginToken(emailA);
        mockMvc.perform(post("/connections/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isCreated());

        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "firstName", "Alex",
                                "aboutMe", "Hi",
                                "location", "Berlin",
                                "latitude", 52.52,
                                "longitude", 13.40,
                                "maxRadiusKm", 50,
                                "birthDate", "1992-01-01",
                                "gender", "male"))))
                .andExpect(status().isOk());

        mockMvc.perform(patch("/me/bio")
                        .header("Authorization", "Bearer " + tokenA)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "lookingFor", "female",
                                "lookingForAgeMin", 28,
                                "lookingForAgeMax", 45,
                                "relationshipType", "dating",
                                "smoking", "no",
                                "drinking", "no",
                                "activityLevel", "high",
                                "sleepSchedule", "night_owl",
                                "vibe", "romantic"))))
                .andExpect(status().isOk());

        String tokenB = loginToken(emailB);

        mockMvc.perform(get("/users/" + idA)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idA))
                .andExpect(jsonPath("$.firstName").value("Alex"))
                .andExpect(jsonPath("$.email").doesNotExist())
                .andExpect(jsonPath("$.profileCompleted").value(true));

        mockMvc.perform(get("/users/" + idA + "/profile")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idA))
                .andExpect(jsonPath("$.location").value("Berlin"))
                .andExpect(jsonPath("$.aboutMe").value("Hi"))
                .andExpect(jsonPath("$.gender").value("male"))
                .andExpect(jsonPath("$.profileCompleted").value(true));

        mockMvc.perform(get("/users/" + idA + "/bio")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idA))
                .andExpect(jsonPath("$.vibe").value("romantic"))
                .andExpect(jsonPath("$.lookingFor").value("female"))
                .andExpect(jsonPath("$.profileCompleted").value(true));
    }

    @Test
    void usersEndpointsVisibleWhenRecommended() throws Exception {
        String emailA = "rec-a-" + UUID.randomUUID() + "@example.com";
        String emailB = "rec-b-" + UUID.randomUUID() + "@example.com";
        registerReturningId(emailA);
        long idB = registerReturningId(emailB);
        String tokenA = loginToken(emailA);

        completeProfile(tokenA, "Anna", "Oslo explorer", "Oslo", 59.91, 10.75, 50, "1995-06-20", "female");
        completeBio(tokenA, "both", 25, 40);

        String tokenB = loginToken(emailB);
        completeProfile(tokenB, "Bea", "Coffee and books", "Oslo", 59.92, 10.76, 50, "1996-03-15", "female");
        completeBio(tokenB, "both", 25, 40);

        mockMvc.perform(get("/recommendations").header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.userId == " + idB + ")]").exists());

        mockMvc.perform(get("/users/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idB))
                .andExpect(jsonPath("$.firstName").value("Bea"))
                .andExpect(jsonPath("$.email").doesNotExist());

        mockMvc.perform(get("/users/" + idB + "/profile")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idB))
                .andExpect(jsonPath("$.location").value("Oslo"))
                .andExpect(jsonPath("$.aboutMe").value("Coffee and books"))
                .andExpect(jsonPath("$.gender").value("female"));

        mockMvc.perform(get("/users/" + idB + "/bio")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(idB))
                .andExpect(jsonPath("$.lookingFor").value("both"));
    }

    @Test
    void usersEndpointsNotVisibleWhenConnectionRejected() throws Exception {
        String emailA = "rej-a-" + UUID.randomUUID() + "@example.com";
        String emailB = "rej-b-" + UUID.randomUUID() + "@example.com";
        long idA = registerReturningId(emailA);
        long idB = registerReturningId(emailB);

        String tokenA = loginToken(emailA);
        MvcResult created = mockMvc.perform(post("/connections/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isCreated())
                .andReturn();

        long connectionId = objectMapper
                .readTree(created.getResponse().getContentAsString())
                .get("id")
                .asLong();

        String tokenB = loginToken(emailB);
        mockMvc.perform(put("/connections/" + connectionId + "?status=rejected")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk());

        mockMvc.perform(get("/users/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isNotFound());

        mockMvc.perform(get("/users/" + idA)
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isNotFound());
    }

    private void completeProfile(
            String token,
            String firstName,
            String aboutMe,
            String location,
            double latitude,
            double longitude,
            int maxRadiusKm,
            String birthDate,
            String gender)
            throws Exception {
        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "firstName", firstName,
                                "aboutMe", aboutMe,
                                "location", location,
                                "latitude", latitude,
                                "longitude", longitude,
                                "maxRadiusKm", maxRadiusKm,
                                "birthDate", birthDate,
                                "gender", gender))))
                .andExpect(status().isOk());
    }

    private void completeBio(String token, String lookingFor, int ageMin, int ageMax) throws Exception {
        mockMvc.perform(patch("/me/bio")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "lookingFor", lookingFor,
                                "lookingForAgeMin", ageMin,
                                "lookingForAgeMax", ageMax,
                                "relationshipType", "friendship",
                                "smoking", "no",
                                "drinking", "occasionally",
                                "activityLevel", "moderate",
                                "sleepSchedule", "flexible",
                                "vibe", "nerd"))))
                .andExpect(status().isOk());

        mockMvc.perform(patch("/me/profile")
                        .header("Authorization", "Bearer " + token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isOk());
    }

    private long registerReturningId(String email) throws Exception {
        MvcResult result = mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", email,
                                "password", PASSWORD))))
                .andExpect(status().isCreated())
                .andReturn();
        return objectMapper.readTree(result.getResponse().getContentAsString()).get("id").asLong();
    }

    private String registerAndGetToken(String email) throws Exception {
        registerReturningId(email);
        return loginToken(email);
    }

    private String loginToken(String email) throws Exception {
        MvcResult loginResult = mockMvc.perform(post("/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "email", email,
                                "password", PASSWORD))))
                .andExpect(status().isOk())
                .andReturn();
        Cookie accessToken = loginResult.getResponse().getCookie("access_token");
        assertThat(accessToken).isNotNull();
        return accessToken.getValue();
    }
}
