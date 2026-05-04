package com.example.web.profile;

import com.example.web.connection.Connection;
import com.example.web.connection.ConnectionRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class ProfileVisibilityService {

    private final ConnectionRepository connectionRepository;

    public ProfileVisibilityService(ConnectionRepository connectionRepository) {
        this.connectionRepository = connectionRepository;
    }

    /**
     * Another user may see profile data only if recommended, pending connection, or connected.
     * Recommendation exposure is added when that feature exists; until then, connection-based only.
     */
    public boolean canView(Long viewerUserId, Long targetUserId) {
        if (viewerUserId.equals(targetUserId))
            return true;
        Optional<Connection> link = connectionRepository.findBetweenUsers(viewerUserId, targetUserId);
        return link.filter(connection -> "pending".equals(connection.getStatus())
                        || "accepted".equals(connection.getStatus()))
                .isPresent();
    }
}
