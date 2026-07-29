package com.spotvibe.api.service;

import com.spotvibe.api.dto.AuthResponse;
import com.spotvibe.api.dto.LoginRequest;
import com.spotvibe.api.dto.RegisterRequest;
import com.spotvibe.api.model.User;
import com.spotvibe.api.repository.UserRepository;
import java.time.LocalDateTime;
import java.time.Duration;
import java.time.Instant;
import java.security.SecureRandom;
import java.util.Base64;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordHasher passwordHasher;
    private final Map<String, Session> sessions = new ConcurrentHashMap<>();
    private final SecureRandom secureRandom = new SecureRandom();
    private final Duration sessionTtl;

    public AuthService(UserRepository userRepository, PasswordHasher passwordHasher,
                       @org.springframework.beans.factory.annotation.Value("${app.auth.session-ttl-minutes:1440}") long sessionTtlMinutes) {
        this.userRepository = userRepository;
        this.passwordHasher = passwordHasher;
        this.sessionTtl = Duration.ofMinutes(Math.max(1, sessionTtlMinutes));
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        validateRegistration(request);

        String username = request.username().trim();
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        if (userRepository.findByUsername(username).isPresent()) {
            throw new IllegalArgumentException("Username is already in use.");
        }
        if (userRepository.findByEmail(email).isPresent()) {
            throw new IllegalArgumentException("Email is already in use.");
        }

        User user = userRepository.save(new User(username, email, passwordHasher.hash(request.password()),
                true, true, LocalDateTime.now()));
        return responseFor(user);
    }

    public AuthResponse login(LoginRequest request) {
        if (request == null || !hasText(request.emailOrUsername()) || !hasText(request.password())) {
            throw new IllegalArgumentException("Email or username and password are required.");
        }

        String identifier = request.emailOrUsername().trim();
        User user = userRepository.findByEmail(identifier.toLowerCase(Locale.ROOT))
                .or(() -> userRepository.findByUsername(identifier))
                .orElseThrow(() -> new IllegalArgumentException("Invalid email, username, or password."));

        if (!passwordHasher.matches(request.password(), user.getPassword())) {
            throw new IllegalArgumentException("Invalid email, username, or password.");
        }
        return responseFor(user);
    }

    public void logout(String token) {
        if (hasText(token)) {
            sessions.remove(token.trim());
        }
    }

    public Long authenticate(String token) {
        if (!hasText(token)) {
            throw new IllegalArgumentException("Authentication required.");
        }
        String normalizedToken = token.trim();
        Session session = sessions.get(normalizedToken);
        if (session == null || !session.expiresAt().isAfter(Instant.now())) {
            sessions.remove(normalizedToken);
            throw new IllegalArgumentException("Invalid or expired token.");
        }
        return session.userId();
    }

    private AuthResponse responseFor(User user) {
        byte[] tokenBytes = new byte[32];
        secureRandom.nextBytes(tokenBytes);
        String token = Base64.getUrlEncoder().withoutPadding().encodeToString(tokenBytes);
        sessions.put(token, new Session(user.getId(), Instant.now().plus(sessionTtl)));
        return new AuthResponse(token, user.getId(), user.getUsername(),
                user.getNickname(), user.getEmail(), user.getAvatarUrl());
    }

    private void validateRegistration(RegisterRequest request) {
        if (request == null) throw new IllegalArgumentException("A registration payload is required.");
        required("username", request.username());
        required("email", request.email());
        required("password", request.password());
        if (request.password().length() < 8 || !request.password().matches(".*[A-Za-z].*")
                || !request.password().matches(".*\\d.*")) {
            throw new IllegalArgumentException("password must contain at least 8 characters, a letter, and a number.");
        }
        if (!Boolean.TRUE.equals(request.tosAccepted()) || !Boolean.TRUE.equals(request.privacyAccepted())) {
            throw new IllegalArgumentException("Terms of service and privacy policy consent are required.");
        }
    }

    private void required(String field, String value) {
        if (!hasText(value)) throw new IllegalArgumentException(field + " is required.");
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }

    private record Session(Long userId, Instant expiresAt) {
    }
}
