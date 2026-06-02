package com.example.web.profile;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/interests")
@Tag(name = "Interests", description = "Available interests for profiles")
public class InterestController {

    private final InterestRepository interestRepository;

    public InterestController(InterestRepository interestRepository) {
        this.interestRepository = interestRepository;
    }

    // GET /interests - returns all available interests
    @Operation(summary = "Get all available interests", security = @SecurityRequirement(name = "bearerAuth"))
    @GetMapping
    public List<Interest> getAll() {
        return interestRepository.findAll();
    }
}
