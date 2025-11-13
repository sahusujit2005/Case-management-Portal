package com.case_managment_system.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.case_managment_system.entity.LocationForThana;
import com.case_managment_system.repository.LocationForThanaRepository;

@Service
public class LocationForThanaService {

    @Autowired
    private LocationForThanaRepository locationForThanaRepository;

    public List<LocationForThana> getAllLocations() {
        return locationForThanaRepository.findAll();
    }

    public LocationForThana getLocationById(Long id) {
        return locationForThanaRepository.findById(id).orElse(null);
    }

    public LocationForThana createLocation(LocationForThana location) {
        return locationForThanaRepository.save(location);
    }

    public LocationForThana updateLocation(Long id, LocationForThana location) {
        location.setId(id);
        return locationForThanaRepository.save(location);
    }

    public void deleteLocation(Long id) {
        locationForThanaRepository.deleteById(id);
    }
}
