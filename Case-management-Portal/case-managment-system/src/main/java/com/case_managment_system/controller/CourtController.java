




package com.case_managment_system.controller;

import com.case_managment_system.entity.Court;
import com.case_managment_system.repository.CourtRepository;
import com.case_managment_system.service.CourtService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/courts")
@RequiredArgsConstructor
public class CourtController {

    private final CourtService courtService;
    private final CourtRepository courtRepository;

    @GetMapping("/nearest")
    public ResponseEntity<Court> getNearestCourt(
            @RequestParam double lat,
            @RequestParam double lon,
            @RequestParam String state,
            @RequestParam String caseType
            ) {

        Optional<Court> nearestCourt = courtService.findNearestCourt(lat, lon, state, caseType);

        return nearestCourt
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/by-state/{state}")
    public List<Court> getCourtsByState(@PathVariable String state) {
        return courtRepository.findByState(state);
    }

    @GetMapping("/all")
    public List<Court> getAllCourts() {
        return courtRepository.findAll();
    }

   
    @GetMapping("/by-state-type")
    public List<Court> getCourtsByStateAndType(
            @RequestParam String state,
            @RequestParam Court.CourtType type) {
        return courtRepository.findByStateAndType(state, type);
    }
}
