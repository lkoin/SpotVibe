package com.spotvibe.api.controller;

import com.spotvibe.api.dto.UserProfileResponse;
import com.spotvibe.api.dto.UserUpdateRequest;
import com.spotvibe.api.service.AuthService;
import com.spotvibe.api.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;
    private final AuthService authService;

    public UserController(UserService userService, AuthService authService) {
        this.userService = userService;
        this.authService = authService;
    }

    @GetMapping("/me")
    public UserProfileResponse getProfile(@RequestHeader("Authorization") String authorization) {
        Long userId = authService.authenticate(extractBearerToken(authorization));
        return userService.getProfile(userId);
    }

    @PutMapping("/me")
    public UserProfileResponse updateProfile(
            @RequestHeader("Authorization") String authorization,
            @Valid @RequestBody UserUpdateRequest request) {
        Long userId = authService.authenticate(extractBearerToken(authorization));
        return userService.updateProfile(userId, request);
    }

    @PostMapping("/me/avatar")
    public UserProfileResponse uploadAvatar(
            @RequestHeader("Authorization") String authorization,
            @RequestParam("file") MultipartFile file) {
        Long userId = authService.authenticate(extractBearerToken(authorization));
        return userService.uploadAvatar(userId, file);
    }

    private String extractBearerToken(String authorization) {
        if (authorization != null && authorization.startsWith("Bearer ")) {
            return authorization.substring(7);
        }
        return authorization;
    }
}
