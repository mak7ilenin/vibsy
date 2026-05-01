package com.example.web.connection;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/connections")
public class ConnectionController {
    
    private final ConnectionService connectionService;

    public ConnectionController(ConnectionService connectionService) {
        this.connectionService = connectionService;
    }

    // GET /connections - get all connections for the logged in user
    @GetMapping
    public List<ConnectionResponse> getConnections(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return connectionService.getConnections(userId);
    }

    // GET /connections/requests - get all incoming pending requests
    @GetMapping("/requests")
    public List<ConnectionResponse> getIncomingRequests(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return connectionService.getIncomingRequests(userId);
    }

    // POST /connections/{receiverId} - send a connection request
    @PostMapping("/{receiverId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ConnectionResponse sendRequest(Authentication authentication,
                                          @PathVariable Long receiverId) {
        Long userId = Long.parseLong(authentication.getName());
        return connectionService.sendRequest(userId, receiverId);
    }

    // PUT /connections/{connectionId} - accept or reject a request
    @PutMapping("/{connectionId}")
    public ConnectionResponse respondToRequest(Authentication authentication,
                                               @PathVariable Long connectionId,
                                               @RequestParam String status) {
        Long userId = Long.parseLong(authentication.getName());
        return connectionService.respondToRequest(userId, connectionId, status);
    }

    // DELETE /connections/{connectionId} - disconnect from a user
    @DeleteMapping("/{connectionId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void disconnect(Authentication authentication,
                           @PathVariable Long connectionId) {
        Long userId = Long.parseLong(authentication.getName());
        connectionService.disconnect(userId, connectionId);
    }
}