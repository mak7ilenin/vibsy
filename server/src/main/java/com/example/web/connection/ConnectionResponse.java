package com.example.web.connection;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Connection request or relationship row")
public record ConnectionResponse( 
    Long id,
    Long requesterId,
    Long receiverId,
    String status
) {

    // Converts a Connection entity into a response object
    public static ConnectionResponse from(Connection connection) {
        return new ConnectionResponse(
                connection.getId(),
                connection.getRequester().getId(),
                connection.getReceiver().getId(),
                connection.getStatus().name().toLowerCase()
        );
    }
}
