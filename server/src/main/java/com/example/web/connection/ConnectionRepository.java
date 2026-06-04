package com.example.web.connection;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;
import java.util.Optional;

public interface ConnectionRepository extends JpaRepository<Connection, Long> {

    // Find all connections where the user is either the requester or receiver
    @Query("SELECT c FROM Connection c WHERE c.requester.id = :userId OR c.receiver.id = :userId")
    List<Connection> findAllByUserId(@Param("userId") Long userId);

    // Find all accepted connections for a user (they are fully connected)
    @Query("SELECT c FROM Connection c WHERE (c.requester.id = :userId OR c.receiver.id = :userId) AND c.status = :status")
    List<Connection> findAcceptedByUserId(@Param("userId") Long userId, @Param("status") ConnectionStatus status);

    // Find all incoming pending requests
    List<Connection> findAllByReceiverIdAndStatus(Long receiverId, ConnectionStatus status);

    // Find all outgoing pending requests
    List<Connection> findAllByRequesterIdAndStatus(Long requesterId, ConnectionStatus status);

    // Check if a connection already exists between two users in either direction
    @Query("SELECT c FROM Connection c WHERE (c.requester.id = :userId AND c.receiver.id = :otherId) OR (c.requester.id = :otherId AND c.receiver.id = :userId)")
    Optional<Connection> findBetweenUsers(@Param("userId") Long userId, @Param("otherId") Long otherId);

    // Check if two users are connected (accepted)
    @Query("SELECT COUNT(c) > 0 FROM Connection c WHERE ((c.requester.id = :userId AND c.receiver.id = :otherId) OR (c.requester.id = :otherId AND c.receiver.id = :userId)) AND c.status = com.example.web.connection.ConnectionStatus.ACCEPTED")
    boolean areConnected(@Param("userId") Long userId, @Param("otherId") Long otherId);
}
