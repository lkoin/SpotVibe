package com.spotvibe.api.dto;

public record AuthResponse(String token, Long userId, String username, String nickname, String email, String avatarUrl) {
}
