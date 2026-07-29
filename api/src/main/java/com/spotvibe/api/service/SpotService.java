package com.spotvibe.api.service;

import com.spotvibe.api.dto.SpotRequest;
import com.spotvibe.api.dto.SpotResponse;
import com.spotvibe.api.exception.ResourceNotFoundException;
import com.spotvibe.api.model.Spot;
import com.spotvibe.api.repository.SpotRepository;
import com.spotvibe.api.repository.ReviewRepository;
import java.math.BigDecimal;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class SpotService {

    private final SpotRepository spotRepository;
    private final ReviewRepository reviewRepository;

    public SpotService(SpotRepository spotRepository, ReviewRepository reviewRepository) {
        this.spotRepository = spotRepository;
        this.reviewRepository = reviewRepository;
    }

    public List<SpotResponse> findAll(String city, String category) {
        List<Spot> spots;
        if (hasText(city) && hasText(category)) {
            spots = spotRepository.findByCityIgnoreCaseAndCategoryIgnoreCaseOrderByNameAsc(city.trim(), category.trim());
        } else if (hasText(city)) {
            spots = spotRepository.findByCityIgnoreCaseOrderByNameAsc(city.trim());
        } else if (hasText(category)) {
            spots = spotRepository.findByCategoryIgnoreCaseOrderByNameAsc(category.trim());
        } else {
            spots = spotRepository.findAll().stream().sorted(Comparator.comparing(Spot::getName, String.CASE_INSENSITIVE_ORDER)).toList();
        }
        return spots.stream().map(this::toResponse).toList();
    }

    public SpotResponse findById(Long id) {
        return toResponse(findSpot(id));
    }

    @Transactional
    public SpotResponse create(SpotRequest request) {
        validate(request);
        double rating = request.rating() != null ? request.rating() : 4.5;
        Spot spot = new Spot(request.name().trim(), request.description().trim(), request.category().trim(),
                request.address().trim(), request.city().trim(), request.latitude(), request.longitude(),
                hasText(request.imageUrl()) ? request.imageUrl().trim() : null, rating);
        return toResponse(spotRepository.save(spot));
    }

    @Transactional
    public SpotResponse update(Long id, SpotRequest request) {
        validate(request);
        Spot spot = findSpot(id);
        apply(spot, request);
        return toResponse(spotRepository.save(spot));
    }

    @Transactional
    public void delete(Long id) {
        spotRepository.delete(findSpot(id));
    }

    private Spot findSpot(Long id) {
        return spotRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Spot with id " + id + " was not found."));
    }

    private void apply(Spot spot, SpotRequest request) {
        double rating = request.rating() != null ? request.rating() : 4.5;
        spot.update(request.name().trim(), request.description().trim(), request.category().trim(),
                request.address().trim(), request.city().trim(), request.latitude(), request.longitude(),
                hasText(request.imageUrl()) ? request.imageUrl().trim() : null, rating);
    }

    private void validate(SpotRequest request) {
        if (request == null) throw new IllegalArgumentException("A spot payload is required.");
        required("name", request.name());
        required("description", request.description());
        required("category", request.category());
        required("address", request.address());
        required("city", request.city());
        if (request.latitude() == null || request.latitude().compareTo(BigDecimal.valueOf(-90)) < 0 || request.latitude().compareTo(BigDecimal.valueOf(90)) > 0) {
            throw new IllegalArgumentException("latitude must be between -90 and 90.");
        }
        if (request.longitude() == null || request.longitude().compareTo(BigDecimal.valueOf(-180)) < 0 || request.longitude().compareTo(BigDecimal.valueOf(180)) > 0) {
            throw new IllegalArgumentException("longitude must be between -180 and 180.");
        }
    }

    private void required(String field, String value) {
        if (!hasText(value)) throw new IllegalArgumentException(field + " is required.");
    }

    private boolean hasText(String value) {
        return value != null && !value.isBlank();
    }

    private SpotResponse toResponse(Spot spot) {
        Double averageRating = reviewRepository.findAverageRatingBySpotId(spot.getId());
        return new SpotResponse(spot.getId(), spot.getName(), spot.getDescription(), spot.getCategory(),
                spot.getAddress(), spot.getCity(), spot.getLatitude(), spot.getLongitude(), spot.getImageUrl(),
                averageRating == null ? 0 : averageRating,
                reviewRepository.countBySpotId(spot.getId()), spot.getCreatedAt(), spot.getUpdatedAt());
    }
}
