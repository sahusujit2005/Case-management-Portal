package com.case_managment_system.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.case_managment_system.entity.District;
import com.case_managment_system.repository.DistrictRepository;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/districts")
@RequiredArgsConstructor
public class DistrictController {

    private final DistrictRepository districtRepository;

    @GetMapping("/states")
    public List<String> getAllUniqueStates() {
        return districtRepository.findDistinctStates();
    }

    @GetMapping("/by-state/{state}")
    public List<District> getDistrictsByState(@PathVariable String state) {
        return districtRepository.findByStateIgnoreCase(state);
    }
}
