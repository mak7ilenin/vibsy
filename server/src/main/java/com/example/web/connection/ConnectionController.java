package com.example.web.connection;

import com.example.web.auth.ErrorResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/connections")
@Tag(name = "Connections", description = "Connection requests, responses, and disconnect")
public class ConnectionController {

        private final ConnectionService connectionService;

        public ConnectionController(ConnectionService connectionService) {
        this.connectionService = connectionService;
        }

        @Operation(
                summary = "List my connections",
                description = "Accepted connected profile/user ids for the current user.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "200",
                                description = "Connected profile/user ids",
                                content =
                                        @Content(
                                                array =
                                                        @ArraySchema(
                                                                schema = @Schema(type = "integer", format = "int64")))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @GetMapping
        public List<Long> getConnections(Authentication authentication) {
                Long userId = Long.parseLong(authentication.getName());
                return connectionService.getConnections(userId);
        }

        @Operation(
                summary = "Incoming pending requests",
                description = "Connections where you are the receiver and status is pending.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "200",
                                description = "Pending incoming requests",
                                content =
                                        @Content(
                                                array =
                                                        @ArraySchema(
                                                                schema = @Schema(implementation = ConnectionResponse.class)))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @GetMapping("/requests")
        public List<ConnectionResponse> getIncomingRequests(Authentication authentication) {
                Long userId = Long.parseLong(authentication.getName());
                return connectionService.getIncomingRequests(userId);
        }

        @Operation(
                summary = "Outgoing pending requests",
                description = "Connections where you are the requester and status is pending.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "200",
                                description = "Pending outgoing requests",
                                content =
                                        @Content(
                                                array =
                                                        @ArraySchema(
                                                                schema = @Schema(implementation = ConnectionResponse.class)))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @GetMapping("/requests/outgoing")
        public List<ConnectionResponse> getOutgoingRequests(Authentication authentication) {
                Long userId = Long.parseLong(authentication.getName());
                return connectionService.getOutgoingRequests(userId);
        }

        @Operation(
                summary = "Send a connection request",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "201",
                                description = "Request created",
                                content = @Content(schema = @Schema(implementation = ConnectionResponse.class))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @PostMapping("/{receiverId}")
        @ResponseStatus(HttpStatus.CREATED)
        public ConnectionResponse sendRequest(
                Authentication authentication,
                @Parameter(
                                name = "receiverId",
                                description = "User id to connect with",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long receiverId) {
                Long userId = Long.parseLong(authentication.getName());
                return connectionService.sendRequest(userId, receiverId);
        }

        @Operation(
                summary = "Accept or reject a pending request",
                description = "Only the receiver may respond; use status `accepted` or `rejected`.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "200",
                                description = "Updated connection",
                                content = @Content(schema = @Schema(implementation = ConnectionResponse.class))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @PutMapping("/{connectionId}")
        public ConnectionResponse respondToRequest(
                Authentication authentication,
                @Parameter(
                                name = "connectionId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long connectionId,
                @Parameter(
                                name = "status",
                                description = "`accepted` or `rejected`",
                                in = ParameterIn.QUERY,
                                required = true,
                                schema = @Schema(allowableValues = {"accepted", "rejected"}))
                        @RequestParam
                        String status) {
                Long userId = Long.parseLong(authentication.getName());
                return connectionService.respondToRequest(userId, connectionId, status);
        }

        @Operation(
                summary = "Disconnect",
                description = "Remove an accepted or pending connection if you are requester or receiver.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(responseCode = "204", description = "Disconnected"),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @DeleteMapping("/{connectionId}")
        @ResponseStatus(HttpStatus.NO_CONTENT)
        public void disconnect(
                Authentication authentication,
                @Parameter(
                                name = "connectionId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long connectionId) {
                Long userId = Long.parseLong(authentication.getName());
                connectionService.disconnect(userId, connectionId);
        }

        @Operation(
                summary = "Disconnect from a connected user",
                description = "Remove an accepted connection by the other user's profile/user id.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(responseCode = "204", description = "Disconnected"),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @DeleteMapping("/users/{otherUserId}")
        @ResponseStatus(HttpStatus.NO_CONTENT)
        public void disconnectFromUser(
                Authentication authentication,
                @Parameter(
                                name = "otherUserId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long otherUserId) {
                Long userId = Long.parseLong(authentication.getName());
                connectionService.disconnectFromUser(userId, otherUserId);
        }
}
