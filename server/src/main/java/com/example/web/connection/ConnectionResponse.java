package com.example.web.connection;

// What gets sent back to the frontend for each connection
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
                connection.getStatus()
        );
    }
}
