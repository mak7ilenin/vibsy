package com.example.web.dismissal;

import com.example.web.user.User;
import com.example.web.user.UserNotFoundException;
import com.example.web.user.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class DismissalService {
    
    private final DismissalRepository dismissalRepository;
    private final UserRepository userRepository;

    public DismissalService(DismissalRepository dismissalRepository, UserRepository userRepository) {
        this.dismissalRepository = dismissalRepository;
        this.userRepository = userRepository;
    }

    // Dismiss a user from recommendations and make them not appear again
    @Transactional
    public void dismiss(Long userId, Long dismissedId) {
        // Can't dismiss yourself
        if (userId.equals(dismissedId))
            throw new IllegalArgumentException("Cannot dismiss yourself");

        // If already dismissed, do nothing just skip
        if (dismissalRepository.existsByUserIdAndDismissedId(userId, dismissedId))
            return;

        // Look up both users to make sure they exist
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));
        User dismissed = userRepository.findById(dismissedId)
                .orElseThrow(() -> new UserNotFoundException("User not found"));

        // Save the dismissal to the database
        dismissalRepository.save(new Dismissal(user, dismissed));
    }
}
