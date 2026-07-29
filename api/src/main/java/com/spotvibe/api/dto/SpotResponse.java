package com.spotvibe.api.dto;

import java.math.BigDecimal;
import java.time.Instant;

public record SpotResponse(
        Long id,
        String name,
        String description,
        String category,
        String address,
        String city,
        BigDecimal latitude,
        BigDecimal longitude,
        String imageUrl,
        double rating,
        long reviewsCount,
        Instant createdAt,
        Instant updatedAt) {
}
