package com.example.web.auth;

import com.example.web.user.User;
import com.example.web.user.UserRepository;
import java.util.Locale;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtService jwtService) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    @Transactional
    public LoginResult register(RegisterRequest request) {
        String normalizedEmail = normalizeEmail(request.email());

        if (userRepository.existsByEmail(normalizedEmail))
            throw new DuplicateEmailException("Email is already registered");

        try {
            User user = userRepository.saveAndFlush(new User(
                    normalizedEmail,
                    passwordEncoder.encode(request.password())));

            return new LoginResult(
                    user.getId(), user.getEmail(), jwtService.generateToken(user.getId()));
        } catch (DataIntegrityViolationException exception) {
            throw new DuplicateEmailException("Email is already registered");
        }
    }

    @Transactional(readOnly = true)
    public LoginResult login(LoginRequest request) {
        String normalizedEmail = normalizeEmail(request.email());

        User user = userRepository.findByEmail(normalizedEmail)
                .filter(candidate -> passwordEncoder.matches(request.password(), candidate.getPasswordHash()))
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        return new LoginResult(
                user.getId(),
                user.getEmail(),
                jwtService.generateToken(user.getId()));
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase(Locale.ROOT);
    }
}