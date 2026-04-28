package com.example.web.connection;

import org.springframework.http.HttpStatus;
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
    public List<ConnectionResponse> getConnections(@RequestAttribute("userId") Long userId) {
        return connectionService.getConnections(userId);
    }

    // GET /connections/requests - get all incoming pending requests
    @GetMapping("/requests")
    public List<ConnectionResponse> getIncomingRequests(@RequestAttribute("userId") Long userId) {
        return connectionService.getIncomingRequests(userId);
    }

    // POST /connections/{receiverId} - send a connection request
    @PostMapping("/{receiverId}")
    @ResponseStatus(HttpStatus.CREATED)
    public ConnectionResponse sendRequest(@RequestAttribute("userId") Long userId,
                                          @PathVariable Long receiverId) {
        return connectionService.sendRequest(userId, receiverId);
    }

    // PUT /connections/{connectionId} - accept or reject a request
    @PutMapping("/{connectionId}")
    public ConnectionResponse respondToRequest(@RequestAttribute("userId") Long userId,
                                               @PathVariable Long connectionId,
                                               @RequestParam String status) {
        return connectionService.respondToRequest(userId, connectionId, status);
    }

    // DELETE /connections/{connectionId} - disconnect from a user
    @DeleteMapping("/{connectionId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void disconnect(@RequestAttribute("userId") Long userId,
                           @PathVariable Long connectionId) {
        connectionService.disconnect(userId, connectionId);
    }
}

