package com.spotvibe.api.repository;

import com.spotvibe.api.model.Review;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Optional<Review> findByUserIdAndSpotId(Long userId, Long spotId);
    long countByUserId(Long userId);
    long countBySpotId(Long spotId);
    @org.springframework.data.jpa.repository.Query("select avg(r.rating) from Review r where r.spot.id = ?1")
    Double findAverageRatingBySpotId(Long spotId);
}
