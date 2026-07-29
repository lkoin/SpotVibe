package com.spotvibe.api.service;

import com.spotvibe.api.dto.UserProfileResponse;
import com.spotvibe.api.dto.UserUpdateRequest;
import com.spotvibe.api.model.User;
import com.spotvibe.api.repository.UserRepository;
import com.spotvibe.api.repository.ReviewRepository;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Locale;
import java.util.UUID;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
@Transactional(readOnly = true)
public class UserService {

    private static final Logger log = LoggerFactory.getLogger(UserService.class);
    private final UserRepository userRepository;
    private final ReviewRepository reviewRepository;
    private final Path uploadDir;

    public UserService(UserRepository userRepository,
                       ReviewRepository reviewRepository, @Value("${app.upload-dir:uploads/avatars}") String uploadDir) {
        this.userRepository = userRepository;
        this.reviewRepository = reviewRepository;
        this.uploadDir = Paths.get(uploadDir).toAbsolutePath().normalize();
    }

    public UserProfileResponse getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        return toProfileResponse(user);
    }

    @Transactional
    public UserProfileResponse updateProfile(Long userId, UserUpdateRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        if (request.email() != null && !request.email().isBlank()) {
            String email = request.email().trim().toLowerCase(Locale.ROOT);
            if (!email.equals(user.getEmail()) && userRepository.findByEmail(email).isPresent()) {
                throw new IllegalArgumentException("Email is already in use.");
            }
            user.updateProfile(request.nickname(), email);
        } else {
            user.updateProfile(request.nickname(), user.getEmail());
        }

        userRepository.save(user);
        return toProfileResponse(user);
    }

    @Transactional
    public UserProfileResponse uploadAvatar(Long userId, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));

        try {
            Files.createDirectories(uploadDir);

            String extension = "";
            String originalName = file.getOriginalFilename();
            if (originalName != null && originalName.contains(".")) {
                extension = originalName.substring(originalName.lastIndexOf("."));
            }
            String filename = UUID.randomUUID().toString() + extension;
            Path targetPath = uploadDir.resolve(filename);
            file.transferTo(targetPath.toFile());

            user.setAvatarUrl("/uploads/avatars/" + filename);
            userRepository.save(user);
            return toProfileResponse(user);
        } catch (Exception e) {
            log.error("Failed to upload avatar for user {}", userId, e);
            throw new RuntimeException("Failed to upload avatar: " + e.getMessage(), e);
        }
    }

    private UserProfileResponse toProfileResponse(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getUsername(),
                user.getNickname(),
                user.getEmail(),
                user.getAvatarUrl(), reviewRepository.countByUserId(user.getId()));
    }
}
