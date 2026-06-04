package com.example.web;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import jakarta.servlet.http.Cookie;
import java.util.Map;
import java.util.UUID;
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
class ConnectionIntegrationTests {

    private static final String PASSWORD = "super-secret-password";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void pendingRequestsUseRequestEndpointsAndAcceptedConnectionsUseIdsOnly() throws Exception {
        String emailA = "conn-a-" + UUID.randomUUID() + "@example.com";
        String emailB = "conn-b-" + UUID.randomUUID() + "@example.com";
        long idA = registerReturningId(emailA);
        long idB = registerReturningId(emailB);
        String tokenA = loginToken(emailA);
        String tokenB = loginToken(emailB);

        MvcResult created = mockMvc.perform(post("/connections/" + idB)
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.requesterId").value(idA))
                .andExpect(jsonPath("$.receiverId").value(idB))
                .andExpect(jsonPath("$.status").value("pending"))
                .andReturn();

        long connectionId = objectMapper
                .readTree(created.getResponse().getContentAsString())
                .get("id")
                .asLong();

        mockMvc.perform(get("/connections")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[?(@ == " + idB + ")]").doesNotExist());

        mockMvc.perform(get("/connections")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andExpect(jsonPath("$[?(@ == " + idA + ")]").doesNotExist());

        mockMvc.perform(get("/connections/requests")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.id == " + connectionId + " && @.status == 'pending')]").exists());

        mockMvc.perform(get("/connections/requests/outgoing")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.id == " + connectionId + " && @.status == 'pending')]").exists());

        mockMvc.perform(put("/connections/" + connectionId + "?status=accepted")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("accepted"));

        mockMvc.perform(get("/connections")
                        .header("Authorization", "Bearer " + tokenA))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@ == " + idB + ")]").exists());

        mockMvc.perform(get("/connections")
                        .header("Authorization", "Bearer " + tokenB))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@ == " + idA + ")]").exists());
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
