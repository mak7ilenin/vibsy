package com.example.web.dismissal;

import org.springframework.http.HttpStatus;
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
    public void dismiss(@RequestAttribute("userId") Long userId,
                        @PathVariable Long dismissedId) {
        dismissalService.dismiss(userId, dismissedId);
    }
}
