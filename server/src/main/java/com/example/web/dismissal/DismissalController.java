package com.example.web.dismissal;

import com.example.web.auth.ErrorResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dismissals")
@Tag(name = "Dismissals", description = "Dismiss a recommended user so they are not suggested again")
public class DismissalController {

    private final DismissalService dismissalService;

    public DismissalController(DismissalService dismissalService) {
        this.dismissalService = dismissalService;
    }

    @Operation(
            summary = "Dismiss a user from recommendations",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                    @ApiResponse(responseCode = "204", description = "Dismissal recorded"),
                    @ApiResponse(
                            responseCode = "401",
                            description = "Missing or invalid JWT",
                            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
            })
    @PostMapping("/{dismissedId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void dismiss(
            Authentication authentication,
            @Parameter(
                            name = "dismissedId",
                            description = "User id to dismiss from recommendations",
                            in = ParameterIn.PATH,
                            required = true,
                            schema = @Schema(type = "integer", format = "int64"))
                    @PathVariable
                    Long dismissedId) {
        Long userId = Long.parseLong(authentication.getName());
        dismissalService.dismiss(userId, dismissedId);
    }
}
