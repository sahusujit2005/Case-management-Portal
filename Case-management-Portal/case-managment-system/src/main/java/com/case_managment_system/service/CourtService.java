
package com.case_managment_system.service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.Court.CourtType;
import com.case_managment_system.repository.CourtRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CourtService {

    private final CourtRepository courtRepository;

    // Method to find nearest court based on location (lat, lon), state, and case type
    public Optional<Court> findNearestCourt(double lat, double lon, String state, String caseType) {
        // Fetch courts by state
        List<Court> courts = courtRepository.findByState(state);

        // Get required court type based on case type
        Court.CourtType requiredCourtType = getCourtTypeForCase(caseType);

        // Filter courts based on the required court type
        List<Court> filteredCourts = courts.stream()
                .filter(court -> court.getType() == requiredCourtType)
                .collect(Collectors.toList());

        // Find the nearest court by calculating distance
        return filteredCourts.stream()
                .min((court1, court2) -> Double.compare(
                        calculateDistance(lat, lon, court1.getLatitude(), court1.getLongitude()),
                        calculateDistance(lat, lon, court2.getLatitude(), court2.getLongitude())
                ));
    }

    // // Method to map case type to court type (simplified case types)
    // private Court.CourtType getCourtTypeForCase(String caseType) {
    //     switch (caseType.toLowerCase()) {
    //         case "civil":
    //         case "divorce":
    //         case "property":
    //             return Court.CourtType.DISTRICT; // District courts handle civil, property, divorce cases
    //         case "criminal":
    //         case "murder":
    //         case "theft":
    //             return Court.CourtType.HIGH; // High courts for criminal offenses like murder, theft
    //         case "constitutional":
    //             return Court.CourtType.SUPREME; // Supreme Court for constitutional matters
    //         default:
    //             return Court.CourtType.DISTRICT; // Default to District if the case type is unrecognized
    //     }
    // }

    private Court.CourtType getCourtTypeForCase(String caseType) {
    if (caseType == null) return CourtType.DISTRICT;

    switch (caseType.trim().toLowerCase()) {
        case "civil":
        case "divorce":
        case "property":
        case "family":
        case "land":
            return CourtType.DISTRICT;

        case "criminal":
        case "domestic violence":
        case "assault":
        case "theft":
        case "fraud":
            return CourtType.DISTRICT;

        case "murder":
        case "terrorism":
        case "sedition":
            return CourtType.HIGH;

        case "constitutional":
        case "writ":
        case "fundamental rights":
            return CourtType.SUPREME;

        default:
            return CourtType.DISTRICT;
    }
}

    // Method to calculate the distance between two geographical points
    private double calculateDistance(double lat1, double lon1, double lat2, double lon2) {
        final double R = 6371; // Earth radius in kilometers
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                   Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2)) *
                   Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Returns the distance in kilometers
    }
}

