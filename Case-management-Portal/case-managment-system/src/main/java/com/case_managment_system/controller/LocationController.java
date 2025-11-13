package com.case_managment_system.controller;


import com.case_managment_system.dto.LocationRequestDTO;
import com.case_managment_system.dto.LocationResponseDTO;
import com.case_managment_system.service.LocationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/locations")
@RequiredArgsConstructor
public class LocationController {

    private final LocationService locationService;

    @PostMapping
    public ResponseEntity<LocationResponseDTO> create(@RequestBody LocationRequestDTO dto) {
        return ResponseEntity.ok(locationService.createLocation(dto));
    }

    @GetMapping
    public ResponseEntity<List<LocationResponseDTO>> getAll() {
        return ResponseEntity.ok(locationService.getAllLocations());
    }

    @GetMapping("/{id}")
    public ResponseEntity<LocationResponseDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(locationService.getLocationById(id));
    }
}
