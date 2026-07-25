package com.spotvibe.api.dto;

public record LoginRequest(String emailOrUsername, String password) {
}
