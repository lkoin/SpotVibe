package com.spotvibe.api.dto;

import java.math.BigDecimal;

public record SpotRequest(
        String name,
        String description,
        String category,
        String address,
        String city,
        BigDecimal latitude,
        BigDecimal longitude,
        String imageUrl,
        Double rating) {
}
