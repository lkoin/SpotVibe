package com.spotvibe.api.service;

import com.spotvibe.api.dto.ReviewRequest;
import com.spotvibe.api.dto.ReviewResponse;
import com.spotvibe.api.model.Review;
import com.spotvibe.api.model.Spot;
import com.spotvibe.api.model.User;
import com.spotvibe.api.repository.ReviewRepository;
import com.spotvibe.api.repository.SpotRepository;
import com.spotvibe.api.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class ReviewService {
    private final ReviewRepository reviewRepository;
    private final SpotRepository spotRepository;
    private final UserRepository userRepository;
    public ReviewService(ReviewRepository reviewRepository, SpotRepository spotRepository, UserRepository userRepository) {
        this.reviewRepository = reviewRepository; this.spotRepository = spotRepository; this.userRepository = userRepository;
    }
    @Transactional
    public ReviewResponse upsert(Long userId, Long spotId, ReviewRequest request) {
        if (request == null || request.rating() == null || request.rating() < 1 || request.rating() > 5) throw new IllegalArgumentException("rating must be between 1 and 5.");
        String comment = request.comment() == null ? null : request.comment().trim();
        if (comment != null && comment.length() > 1_000) throw new IllegalArgumentException("comment must contain at most 1000 characters.");
        User user = userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("User not found."));
        Spot spot = spotRepository.findById(spotId).orElseThrow(() -> new IllegalArgumentException("Spot not found."));
        Review review = reviewRepository.findByUserIdAndSpotId(userId, spotId).orElseGet(() -> new Review(user, spot, request.rating(), comment));
        review.update(request.rating(), comment);
        return toResponse(reviewRepository.save(review));
    }
    private ReviewResponse toResponse(Review review) {
        Long spotId = review.getSpot().getId();
        Double averageRating = reviewRepository.findAverageRatingBySpotId(spotId);
        return new ReviewResponse(review.getId(), spotId, review.getRating(), review.getComment(), averageRating == null ? 0 : averageRating, reviewRepository.countBySpotId(spotId), review.getCreatedAt(), review.getUpdatedAt());
    }
}
