package com.spotvibe.api.dto;

public record RegisterRequest(
        String username,
        String email,
        String password,
        Boolean tosAccepted,
        Boolean privacyAccepted) {
}
