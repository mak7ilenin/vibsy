package com.example.web.config;

import com.example.web.chat.ChatRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.Message;
import org.springframework.messaging.MessageChannel;
import org.springframework.messaging.simp.config.ChannelRegistration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.messaging.simp.stomp.StompCommand;
import org.springframework.messaging.simp.stomp.StompHeaderAccessor;
import org.springframework.messaging.support.ChannelInterceptor;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.security.core.Authentication;
import org.springframework.web.socket.config.annotation.EnableWebSocketMessageBroker;
import org.springframework.web.socket.config.annotation.StompEndpointRegistry;
import org.springframework.web.socket.config.annotation.WebSocketMessageBrokerConfigurer;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {
    
    private final ChatRepository chatRepository;
    private final AllowedOriginsProperties allowedOriginsProperties;

    public WebSocketConfig(ChatRepository chatRepository, AllowedOriginsProperties allowedOriginsProperties) {
        this.chatRepository = chatRepository;
        this.allowedOriginsProperties = allowedOriginsProperties;
    }

    @Override
    public void configureMessageBroker(MessageBrokerRegistry registry) {
        // Clients sub to topics starting with /topic
        registry.enableSimpleBroker("/topic")
                .setHeartbeatValue(new long[]{10000, 10000}) // Send heartbeat every 10 sec
                .setTaskScheduler(taskScheduler());
        // Messages sent from clients start with /app
        registry.setApplicationDestinationPrefixes("/app");
    }

    @Bean
    public ThreadPoolTaskScheduler taskScheduler() {
        ThreadPoolTaskScheduler scheduler = new ThreadPoolTaskScheduler();
        scheduler.setPoolSize(1);
        scheduler.setThreadNamePrefix("ws-heartbeat-");
        scheduler.initialize();
        return scheduler;
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
        // The websocket endpoint clints connect to
        registry.addEndpoint("/ws")
                .setAllowedOriginPatterns(allowedOriginsProperties.asArray())
                .withSockJS(); // Fallback for browsers that don't support websocket
    }

    @Override
    public void configureClientInboundChannel(ChannelRegistration registration) {
        registration.interceptors(new ChannelInterceptor() {
            @Override
            public Message<?> preSend(Message<?> message, MessageChannel channel) {
                StompHeaderAccessor accessor = StompHeaderAccessor.wrap(message);

                // Only check SUBSCRIBE commands
                if (StompCommand.SUBSCRIBE.equals(accessor.getCommand())) {
                    String destination = accessor.getDestination();
                    Authentication auth = (Authentication) accessor.getUser();

                    // Secure /topic/chat/{chatId} subscriptions
                    if (destination != null && destination.startsWith("/topic/chat/")) {
                        if (auth == null)
                            throw new IllegalStateException("Not authorized to subscribe to this topic");

                        String[] parts = destination.split("/");
                        try {
                            Long chatId = Long.parseLong(parts[3]); // chat id
                            Long userId = Long.parseLong(auth.getName());

                            // Check if the user is part of this chat
                            boolean allowed = chatRepository.findById(chatId)
                                    .map(chat -> chat.getUser1().getId().equals(userId)
                                            || chat.getUser2().getId().equals(userId))
                                    .orElse(false);

                            if (!allowed) {
                                throw new IllegalStateException("Not authorized to subscribe to this chat");
                            }
                        } catch (NumberFormatException e) {} // no chat id in path (allow it)
                    }

                    // Secure per-user chat list and notification subscriptions
                    if (destination != null && destination.startsWith("/topic/user/")) {
                        if (auth == null)
                            throw new IllegalStateException("Not authorized to subscribe to this topic");

                        String[] parts = destination.split("/");
                        if (parts.length >= 5
                                && ("chats".equals(parts[4]) || "notifications".equals(parts[4]))) {
                            Long destinationUserId = Long.parseLong(parts[3]);
                            Long userId = Long.parseLong(auth.getName());

                            if (!destinationUserId.equals(userId))
                                throw new IllegalStateException("Not authorized to subscribe to this user topic");
                        }
                    }
                }
                return message;
            }
        });
    }
}
