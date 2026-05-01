package com.example.web.dismissal;

import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/dismissals")
public class DismissalController {
    
    private final DismissalService dismissalService;

    public DismissalController(DismissalService dismissalService) {
        this.dismissalService = dismissalService;
    }

    // POST /dismissals/{dismissedId} - dismiss a user from recommendations
    // Returns 204 No Content on success 
    @PostMapping("/{dismissedId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void dismiss(Authentication authentication,
                        @PathVariable Long dismissedId) {
        Long userId = Long.parseLong(authentication.getName());
        dismissalService.dismiss(userId, dismissedId);
    }
}
