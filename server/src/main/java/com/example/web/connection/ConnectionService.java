package com.example.web.connection;

import com.example.web.user.User;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
public class ConnectionService {

    private final ConnectionRepository connectionRepository;
    private final UserRepository userRepository;

    public ConnectionService(ConnectionRepository connectionRepository, UserRepository userRepository) {
        this.connectionRepository = connectionRepository;
        this.userRepository = userRepository;
    }

    // Send a connection request to another user
    @Transactional
    public ConnectionResponse sendRequest(Long requesterId, Long receiverId) {
        if (requesterId.equals(receiverId))
            throw new IllegalArgumentException("Cannot connect with yourself");

        // Check if a connection already exists in either direction
        connectionRepository.findBetweenUsers(requesterId, receiverId).ifPresent(c -> {
            throw new IllegalStateException("Connection already exists");
        });

        User requester = userRepository.findById(requesterId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
    
        Connection connection = connectionRepository.save(new Connection(requester, receiver));
        return ConnectionResponse.from(connection);
    }

    // Accept or reject an incoming connection request
    @Transactional
    public ConnectionResponse respondToRequest(Long userId, Long connectionId, String status) {
        ConnectionStatus newStatus;
        try {
            newStatus = ConnectionStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Status must be accepted or rejected");
        }
        if (newStatus == ConnectionStatus.PENDING)
            throw new IllegalArgumentException("Status must be accepted or rejected");

        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new IllegalArgumentException("Connection not found"));

        // Only the receiver can respond to the request
        if (!connection.getReceiver().getId().equals(userId))
            throw new IllegalArgumentException("You are not the receiver of this request");

        // Can only respond to pending requests
        if (connection.getStatus() != ConnectionStatus.PENDING)
            throw new IllegalStateException("Connection is no longer pending");

        connection.setStatus(newStatus);
        return ConnectionResponse.from(connectionRepository.save(connection));
    }

    // Disconnect from a user (delete the connection entirely)
    @Transactional
    public void disconnect(Long userId, Long connectionId) {
        Connection connection = connectionRepository.findById(connectionId)
                .orElseThrow(() -> new IllegalArgumentException("Connection not found"));

        // Only someone involved in the connection can disconnect
        if (!connection.getRequester().getId().equals(userId) &&
            !connection.getReceiver().getId().equals(userId))
            throw new IllegalArgumentException("You are not part of this connection");

        connectionRepository.delete(connection);
    }

    // Get all accepted connections for a user - returns only the other user's id
    @Transactional(readOnly = true)
    public List<Long> getConnections(Long userId) {
        return connectionRepository.findAcceptedByUserId(userId, ConnectionStatus.ACCEPTED)
                .stream()
                .map(c -> c.getRequester().getId().equals(userId)
                        ? c.getReceiver().getId()
                        : c.getRequester().getId())
                .toList();
    }

    // Get all incoming pending requests for a user
    @Transactional(readOnly = true)
    public List<ConnectionResponse> getIncomingRequests(Long userId) {
        return connectionRepository.findAllByReceiverIdAndStatus(userId, ConnectionStatus.PENDING)
                .stream()
                .map(ConnectionResponse::from)
                .toList();
    }

    // Get all outgoing pending requests for a user
    @Transactional(readOnly = true)
    public List<ConnectionResponse> getOutgoingRequests(Long userId) {
        return connectionRepository.findAllByRequesterIdAndStatus(userId, ConnectionStatus.PENDING)
                .stream()
                .map(ConnectionResponse::from)
                .toList();
    }

    @Transactional
    public void disconnectFromUser(Long userId, Long otherUserId) {
        Connection connection = connectionRepository.findBetweenUsers(userId, otherUserId)
                .orElseThrow(() -> new IllegalArgumentException("Connection not found"));

        if (connection.getStatus() != ConnectionStatus.ACCEPTED)
            throw new IllegalStateException("Connection is not accepted");

        connectionRepository.delete(connection);
    }
}
