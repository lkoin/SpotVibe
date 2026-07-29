package com.spotvibe.api.dto;

public record UserProfileResponse(
    Long id,
    String username,
    String nickname,
    String email,
    String avatarUrl,
    long reviewsCount) {
}
