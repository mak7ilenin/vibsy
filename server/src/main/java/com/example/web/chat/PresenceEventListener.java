package com.example.web.chat;

import com.example.web.profile.ProfileRepository;
import org.springframework.context.event.EventListener;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.messaging.SessionConnectedEvent;
import org.springframework.web.socket.messaging.SessionDisconnectEvent;

@Component
public class PresenceEventListener {
    
    private final ProfileRepository profileRepository;
    private final SimpMessagingTemplate messagingTemplate;

    public PresenceEventListener(ProfileRepository profileRepository, SimpMessagingTemplate messagingTemplate) {
        this.profileRepository = profileRepository;
        this.messagingTemplate = messagingTemplate;
    }

    // Fires when a user connects
    @EventListener
    public void handleConnect(SessionConnectedEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        Authentication auth = (Authentication) accessor.getUser();
        if (auth == null) return;

        Long userId = Long.parseLong(auth.getName());

        // Set online 
        profileRepository.findByUserId(userId).ifPresent(profile -> {
            profile.setOnline(true);
            profileRepository.save(profile);
        });

        // Broadcast presence update
        messagingTemplate.convertAndSend("/topic/presence", new PresenceUpdate(userId, true));
    }

    // Fire when a user disconnects
    @EventListener
    public void handleDisconnect(SessionDisconnectEvent event) {
        StompHeaderAccessor accessor = StompHeaderAccessor.wrap(event.getMessage());
        Authentication auth = (Authentication) accessor.getUser();
        if (auth == null) return;

        Long userId = Long.parseLong(auth.getName());

        profileRepository.findByUserId(userId).ifPresent(profile -> {
            profile.setOnline(false);
            profileRepository.save(profile);
        });

        // Broadcast
        messagingTemplate.convertAndSend("/topic/presence", new PresenceUpdate(userId, false));
    }
}
