package com.spotvibe.api.dto;

import java.time.Instant;

public record ReviewResponse(Long id, Long spotId, int rating, String comment, double averageRating, long reviewsCount, Instant createdAt, Instant updatedAt) { }
