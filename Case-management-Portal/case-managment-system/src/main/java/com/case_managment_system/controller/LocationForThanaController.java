package com.case_managment_system.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.case_managment_system.entity.LocationForThana;
import com.case_managment_system.service.LocationForThanaService;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/location_for_thana")
public class LocationForThanaController {

    @Autowired
    private LocationForThanaService locationForThanaService;

    @GetMapping
    public List<LocationForThana> getAllLocations() {
        return locationForThanaService.getAllLocations();
    }

    @PostMapping
    public LocationForThana createLocation(@RequestBody LocationForThana location) {
        return locationForThanaService.createLocation(location);
    }

    @PutMapping("/{id}")
    public LocationForThana updateLocation(@PathVariable Long id, @RequestBody LocationForThana location) {
        return locationForThanaService.updateLocation(id, location);
    }

    @DeleteMapping("/{id}")
    public void deleteLocation(@PathVariable Long id) {
        locationForThanaService.deleteLocation(id);
    }
}
