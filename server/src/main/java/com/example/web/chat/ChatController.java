package com.example.web.chat;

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
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/chats")
@Tag(name = "Chats", description = "Get or create chats between connected users")
public class ChatController {
    
    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @Operation(
            summary = "List my chats",
            description = "All chats for the current user, ordered by most recent message first.",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                @ApiResponse(
                    responseCode = "200",
                    description = "Chats",
                    content = @Content(
                        array = @ArraySchema(
                            schema = @Schema(implementation = ChatResponse.class)))),
                @ApiResponse(
                    responseCode = "401",
                    description = "Missing or invalid JWT",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
        })
    @GetMapping
    public List<ChatResponse> getChats(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return chatService.getChats(userId);
    }

    @Operation(
            summary = "Get or create a chat",
            description = "Returns an existing chat with the other user or creates one if it does not exist.",
            security = @SecurityRequirement(name = "bearerAuth"),
            responses = {
                @ApiResponse(
                    responseCode = "200",
                    description = "Chat",
                    content = @Content(schema = @Schema(implementation = ChatResponse.class))),
                @ApiResponse(
                    responseCode = "401",
                    description = "Missing or invalid JWT",
                    content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
        })
    @PostMapping("/{otherUserId}")
    public ChatResponse getOrCreateChat(
            Authentication authentication,
            @Parameter(
                    name = "otherUserId",
                    description = "User id to chat with",
                    in = ParameterIn.PATH,
                    required = true,
                    schema = @Schema(type = "integer", format = "int64"))
                @PathVariable 
                Long otherUserId) {
        Long userId = Long.parseLong(authentication.getName());
        return chatService.getOrCreateChat(userId, otherUserId);
    }
}
