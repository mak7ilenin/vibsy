package com.example.web.recommendation;

import com.example.web.auth.ErrorResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/recommendations")
@Tag(name = "Recommendations", description = "Ranked list of recommended users")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @Operation(
            summary = "Get recommendations",
            description = "Returns up to 10 recommended user ids, ranked by match score. Profile must be completed. Add ?detailed=true for distanceKm and matchPercentage.",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(
                        responseCode = "200",
                        description = "Ranked recommendations",
                        content = @Content(
                                array = @ArraySchema(
                                        schema = @Schema(implementation = RecommendationResponse.class)))),
                    @ApiResponse(
                        responseCode = "401",
                        description = "Missing or invalid JWT",
                        content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
                    @ApiResponse(
                        responseCode = "404",
                        description = "Profile not found or not completed",
                        content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @GetMapping
    public List<RecommendationResponse> getRecommendations(
            Authentication authentication,
            @Parameter(name = "detailed", description = "Include distanceKm and matchPercentage", schema = @Schema(defaultValue = "false"))
            @RequestParam(defaultValue = "false") boolean detailed) {
       Long userId = Long.parseLong(authentication.getName());
       return recommendationService.getRecommendations(userId, detailed); 
    }
}
