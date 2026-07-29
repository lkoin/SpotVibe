package com.spotvibe.api.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;

public record UserUpdateRequest(
        @Size(max = 50) String nickname,
        @Email @Size(max = 254) String email) {
}
