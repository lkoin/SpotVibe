package com.spotvibe.api.controller;

import com.spotvibe.api.dto.SpotRequest;
import com.spotvibe.api.dto.SpotResponse;
import com.spotvibe.api.dto.ReviewRequest;
import com.spotvibe.api.dto.ReviewResponse;
import com.spotvibe.api.service.AuthService;
import com.spotvibe.api.service.ReviewService;
import com.spotvibe.api.service.SpotService;
import jakarta.validation.Valid;
import java.net.URI;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/spots")
public class SpotController {

    private final SpotService spotService;
    private final ReviewService reviewService;
    private final AuthService authService;

    public SpotController(SpotService spotService, ReviewService reviewService, AuthService authService) {
        this.spotService = spotService;
        this.reviewService = reviewService;
        this.authService = authService;
    }

    @GetMapping
    public List<SpotResponse> getSpots(@RequestParam(required = false) String city,
                                       @RequestParam(required = false) String category) {
        return spotService.findAll(city, category);
    }

    @GetMapping("/{id}")
    public SpotResponse getSpot(@PathVariable Long id) {
        return spotService.findById(id);
    }

    @PostMapping("/{id}/reviews")
    public ReviewResponse rateSpot(@PathVariable Long id, @RequestHeader("Authorization") String authorization, @Valid @RequestBody ReviewRequest request) {
        return reviewService.upsert(authService.authenticate(extractBearerToken(authorization)), id, request);
    }

    @PostMapping
    public ResponseEntity<SpotResponse> createSpot(@RequestHeader("Authorization") String authorization, @Valid @RequestBody SpotRequest request) {
        authService.authenticate(extractBearerToken(authorization));
        SpotResponse created = spotService.create(request);
        return ResponseEntity.created(URI.create("/api/spots/" + created.id())).body(created);
    }

    @PutMapping("/{id}")
    public SpotResponse updateSpot(@PathVariable Long id, @RequestHeader("Authorization") String authorization, @Valid @RequestBody SpotRequest request) {
        authService.authenticate(extractBearerToken(authorization));
        return spotService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSpot(@PathVariable Long id, @RequestHeader("Authorization") String authorization) {
        authService.authenticate(extractBearerToken(authorization));
        spotService.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }

    private String extractBearerToken(String authorization) { return authorization != null && authorization.startsWith("Bearer ") ? authorization.substring(7) : authorization; }
}
