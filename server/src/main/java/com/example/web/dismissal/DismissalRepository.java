package com.example.web.dismissal;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Set;

public interface DismissalRepository extends JpaRepository<Dismissal, Long> {

    // Get all dismissals made by a user
    // Used by the recommendation engine to filter out already dismissed users
    Set<Dismissal> findAllByUserId(Long userId);

    // Check if a user has already dismissed someone (prevents duplicate dismissals)
    boolean existsByUserIdAndDismissedId(Long userId, Long dismissedId);
}