package com.spotvibe.api.controller;

import com.spotvibe.api.dto.SpotRequest;
import com.spotvibe.api.dto.SpotResponse;
import com.spotvibe.api.service.SpotService;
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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/spots")
public class SpotController {

    private final SpotService spotService;

    public SpotController(SpotService spotService) {
        this.spotService = spotService;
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

    @PostMapping
    public ResponseEntity<SpotResponse> createSpot(@RequestBody SpotRequest request) {
        SpotResponse created = spotService.create(request);
        return ResponseEntity.created(URI.create("/api/spots/" + created.id())).body(created);
    }

    @PutMapping("/{id}")
    public SpotResponse updateSpot(@PathVariable Long id, @RequestBody SpotRequest request) {
        return spotService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSpot(@PathVariable Long id) {
        spotService.delete(id);
        return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
    }
}
