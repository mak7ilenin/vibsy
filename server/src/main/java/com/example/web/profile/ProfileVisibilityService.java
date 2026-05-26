package com.example.web.profile;

import com.example.web.connection.ConnectionRepository;
import com.example.web.connection.ConnectionStatus;
import com.example.web.recommendation.RecommendationService;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class ProfileVisibilityService {

    private final ConnectionRepository connectionRepository;
    private final RecommendationService recommendationService;

    public ProfileVisibilityService(
            ConnectionRepository connectionRepository, RecommendationService recommendationService) {
        this.connectionRepository = connectionRepository;
        this.recommendationService = recommendationService;
    }

    /** Another user may see profile data if recommended, pending connection, or connected. */
    public boolean canView(Long viewerUserId, Long targetUserId) {
        if (viewerUserId.equals(targetUserId))
            return true;
        Optional<ConnectionStatus> status = connectionRepository
                .findBetweenUsers(viewerUserId, targetUserId)
                .map(c -> c.getStatus());
        if (status.filter(s -> s == ConnectionStatus.PENDING || s == ConnectionStatus.ACCEPTED).isPresent())
            return true;
        return recommendationService.isRecommendedTo(viewerUserId, targetUserId);
    }
}
