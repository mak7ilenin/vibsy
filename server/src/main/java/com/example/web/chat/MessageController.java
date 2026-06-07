package com.example.web.chat;

import com.example.web.auth.ErrorResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/chats/{chatId}/messages")
@Tag(name = "Messages", description = "Send and retrieve messages within a chat")
public class MessageController {
    
        private final MessageService messageService;
        private final ChatMessageBroadcaster chatMessageBroadcaster;

        public MessageController(
                        MessageService messageService,
                        ChatMessageBroadcaster chatMessageBroadcaster) {
                this.messageService = messageService;
                this.chatMessageBroadcaster = chatMessageBroadcaster;
        }

        @Operation(
                summary = "Get paginated messages",
                description = "Returns messages for a chat ordered oldest first. Use page and size to paginate.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "200",
                                description = "Messages page",
                                content = @Content(schema = @Schema(implementation = Page.class))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @GetMapping
        public Page<MessageResponse> getMessages(
                Authentication authentication,
                @Parameter(
                                name = "chatId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long chatId,
                @Parameter(name = "page", description = "Page number (0-based)", schema = @Schema(defaultValue = "0"))
                        @RequestParam(defaultValue = "0")
                        int page,
                @Parameter(name = "size", description = "Page size", schema = @Schema(defaultValue = "20"))
                        @RequestParam(defaultValue = "20")
                        int size) {
                Long userId = Long.parseLong(authentication.getName());
                return messageService.getMessages(chatId, userId, page, size);
        }

        @Operation(
                summary = "Send a message",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(
                                responseCode = "201",
                                description = "Message sent",
                                content = @Content(schema = @Schema(implementation = MessageResponse.class))),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @PostMapping
        @ResponseStatus(HttpStatus.CREATED)
        public MessageResponse sendMessage(
                Authentication authentication,
                @Parameter(
                                name = "chatId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long chatId,
                @io.swagger.v3.oas.annotations.parameters.RequestBody(
                                description = "Message content",
                                required = true,
                                content = @Content(schema = @Schema(implementation = SendMessageRequest.class)))
                        @RequestBody
                        SendMessageRequest request) { 
                Long userId = Long.parseLong(authentication.getName());
                MessageResponse saved = messageService.sendMessage(chatId, userId, request.content());
                chatMessageBroadcaster.broadcastMessage(chatId, userId, saved);

                return saved;
        }

        @Operation(
                summary = "Count unread messages",
                description = "Returns the number of unread messages in a chat not sent by the current user.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(responseCode = "200", description = "Unread count"),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @GetMapping("/unread")
        public long countUnread(
                Authentication authentication,
                @Parameter(
                                name = "chatId",
                                in = ParameterIn.PATH,
                                required = true,
                                schema = @Schema(type = "integer", format = "int64"))
                        @PathVariable
                        Long chatId) { 
                Long userId = Long.parseLong(authentication.getName());
                return messageService.countUnread(chatId, userId);
        }

        // PUT /chats/{chatId}/messages/read - mark all messages in chat as read
        @Operation(
                summary = "Mark chat as read",
                description = "Marks all messages in the chat as read for the current user.",
                security = @SecurityRequirement(name = "bearerAuth"),
                responses = {
                        @ApiResponse(responseCode = "204", description = "Marked as read"),
                        @ApiResponse(
                                responseCode = "401",
                                description = "Missing or invalid JWT",
                                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
                })
        @PutMapping("/read")
        @ResponseStatus(HttpStatus.NO_CONTENT)
        public void markAsRead(Authentication authentication,
                        @PathVariable Long chatId) {
        Long userId = Long.parseLong(authentication.getName());
        messageService.markChatAsRead(chatId, userId);
        }
}
