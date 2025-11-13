// // // package com.case_managment_system.service;


// // // import com.case_managment_system.dto.LocationRequestDTO;
// // // import com.case_managment_system.dto.LocationResponseDTO;
// // // import com.case_managment_system.entity.Location;
// // // import com.case_managment_system.repository.LocationRepository;
// // // import lombok.RequiredArgsConstructor;
// // // import org.springframework.stereotype.Service;

// // // import java.util.List;
// // // import java.util.stream.Collectors;

// // // @Service
// // // @RequiredArgsConstructor
// // // public class LocationService {

// // //     private final LocationRepository locationRepository;

// // //     public LocationResponseDTO createLocation(LocationRequestDTO dto) {
// // //         Location location = new Location(
// // //                 dto.getState(),
// // //                 dto.getDistrict(),
// // //                 dto.getPanchayat(),
// // //                 dto.getVillage()
// // //         );
// // //         location = locationRepository.save(location);
// // //         return toDTO(location);
// // //     }

// // //     public List<LocationResponseDTO> getAllLocations() {
// // //         return locationRepository.findAll()
// // //                 .stream()
// // //                 .map(this::toDTO)
// // //                 .collect(Collectors.toList());
// // //     }

// // //     public LocationResponseDTO getLocationById(Long id) {
// // //         return locationRepository.findById(id)
// // //                 .map(this::toDTO)
// // //                 .orElseThrow(() -> new RuntimeException("Location not found with id " + id));
// // //     }

// // //     private LocationResponseDTO toDTO(Location location) {
// // //         LocationResponseDTO dto = new LocationResponseDTO();
// // //         dto.setId(location.getId());
// // //         dto.setState(location.getState());
// // //         dto.setDistrict(location.getDistrict());
// // //         dto.setPanchayat(location.getPanchayat());
// // //         dto.setVillage(location.getVillage());
// // //         return dto;
// // //     }
// // // }



// // package com.case_managment_system.service;

// // import com.case_managment_system.dto.LocationRequestDTO;
// // import com.case_managment_system.dto.LocationResponseDTO;
// // import com.case_managment_system.entity.Location;
// // import com.case_managment_system.repository.LocationRepository;
// // import lombok.RequiredArgsConstructor;
// // import org.springframework.stereotype.Service;

// // import java.util.List;
// // import java.util.stream.Collectors;

// // @Service
// // @RequiredArgsConstructor
// // public class LocationService {

// //     private final LocationRepository locationRepository;

// //     public LocationResponseDTO createLocation(LocationRequestDTO dto) {
// //         Location location = new Location(
// //                 dto.getState(),
// //                 dto.getDistrict(),
// //                 dto.getPanchayat(),
// //                 dto.getVillage(),
// //                 dto.getLatitude(),        // <-- added
// //                 dto.getLongitude()        // <-- added
// //         );
// //         location = locationRepository.save(location);
// //         return toDTO(location);
// //     }

// //     public List<LocationResponseDTO> getAllLocations() {
// //         return locationRepository.findAll()
// //                 .stream()
// //                 .map(this::toDTO)
// //                 .collect(Collectors.toList());
// //     }

// //     public LocationResponseDTO getLocationById(Long id) {
// //         return locationRepository.findById(id)
// //                 .map(this::toDTO)
// //                 .orElseThrow(() -> new RuntimeException("Location not found with id " + id));
// //     }

// //     private LocationResponseDTO toDTO(Location location) {
// //         LocationResponseDTO dto = new LocationResponseDTO();
// //         dto.setId(location.getId());
// //         dto.setState(location.getState());
// //         dto.setDistrict(location.getDistrict());
// //         dto.setPanchayat(location.getPanchayat());
// //         dto.setVillage(location.getVillage());
// //         dto.setLatitude(location.getLatitude());   // <-- added
// //         dto.setLongitude(location.getLongitude()); // <-- added
// //         return dto;
// //     }
// // }


// package com.case_managment_system.service;

// import com.case_managment_system.dto.LocationRequestDTO;
// import com.case_managment_system.dto.LocationResponseDTO;
// import com.case_managment_system.entity.Location;
// import com.case_managment_system.repository.LocationRepository;
// import lombok.RequiredArgsConstructor;
// import org.springframework.stereotype.Service;

// import java.util.List;
// import java.util.stream.Collectors;

// @Service
// @RequiredArgsConstructor
// public class LocationService {

//     private final LocationRepository locationRepository;

//     // Create a new location and save it to the database
//     public LocationResponseDTO createLocation(LocationRequestDTO dto) {
//         // Creating a Location object from the DTO
//         Location location = new Location(
//                 dto.getState(),
//                 dto.getDistrict(),
//                 dto.getPanchayat(),
//                 dto.getVillage(),
//                 dto.getLatitude(),
//                 dto.getLongitude()
//         );
        
//         // Save location to the repository
//         location = locationRepository.save(location);
        
//         // Convert the saved entity to DTO and return
//         return toDTO(location);
//     }

//     // Get all locations from the database
//     public List<LocationResponseDTO> getAllLocations() {
//         return locationRepository.findAll()
//                 .stream()
//                 .map(this::toDTO) // Convert each Location entity to a LocationResponseDTO
//                 .collect(Collectors.toList());
//     }

//     // Get a location by its ID
//     public LocationResponseDTO getLocationById(Long id) {
//         return locationRepository.findById(id)
//                 .map(this::toDTO) // Convert Location entity to LocationResponseDTO
//                 .orElseThrow(() -> new RuntimeException("Location not found with id " + id));
//     }

//     // Convert Location entity to LocationResponseDTO
//     private LocationResponseDTO toDTO(Location location) {
//         LocationResponseDTO dto = new LocationResponseDTO();
//         dto.setId(location.getId());
//         dto.setState(location.getState());
//         dto.setDistrict(location.getDistrict());
//         dto.setPanchayat(location.getPanchayat());
//         dto.setVillage(location.getVillage());
//         dto.setLatitude(location.getLatitude());
//         dto.setLongitude(location.getLongitude());
//         return dto;
//     }
// }


package com.case_managment_system.service;

import com.case_managment_system.dto.LocationRequestDTO;
import com.case_managment_system.dto.LocationResponseDTO;
import com.case_managment_system.entity.Location;
import com.case_managment_system.repository.LocationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class LocationService {

    private final LocationRepository locationRepository;

    public LocationResponseDTO createLocation(LocationRequestDTO dto) {
        // Validate the input
        if (dto.getLatitude() == null || dto.getLongitude() == null) {
            throw new IllegalArgumentException("Latitude and Longitude are required.");
        }
        
        // Creating a Location object from the DTO
        Location location = new Location(
                dto.getState(),
                dto.getDistrict(),
                dto.getPanchayat(),
                dto.getVillage(),
                dto.getLatitude(),
                dto.getLongitude()
        );
        
        // Save location to the repository
        location = locationRepository.save(location);
        
        // Convert the saved entity to DTO and return
        return toDTO(location);
    }

    // public LocationResponseDTO createLocation(LocationRequestDTO dto) {
    //     // Validate the input
    //     if (dto.getLatitude() == null || dto.getLongitude() == null) {
    //         throw new IllegalArgumentException("Latitude and Longitude are required.");
    //     }
        
    //     // Creating a Location object using the builder pattern
    //     Location location = Location.builder()
    //             .state(dto.getState())
    //             .district(dto.getDistrict())
    //             .panchayat(dto.getPanchayat())
    //             .village(dto.getVillage())
    //             .latitude(dto.getLatitude())
    //             .longitude(dto.getLongitude())
    //             .build();
            
    //     // Save location to the repository
    //     location = locationRepository.save(location);
        
    //     // Convert the saved entity to DTO and return
    //     return toDTO(location);
    // }
    

    // Get all locations from the database
    public List<LocationResponseDTO> getAllLocations() {
        return locationRepository.findAll()
                .stream()
                .map(this::toDTO) // Convert each Location entity to a LocationResponseDTO
                .collect(Collectors.toList());
    }

    // Get a location by its ID
    public LocationResponseDTO getLocationById(Long id) {
        return locationRepository.findById(id)
                .map(this::toDTO) // Convert Location entity to LocationResponseDTO
                .orElseThrow(() -> new RuntimeException("Location not found with id " + id));
    }

    // Convert Location entity to LocationResponseDTO
    private LocationResponseDTO toDTO(Location location) {
        LocationResponseDTO dto = new LocationResponseDTO();
        dto.setId(location.getId());
        dto.setState(location.getState());
        dto.setDistrict(location.getDistrict());
        dto.setPanchayat(location.getPanchayat());
        dto.setVillage(location.getVillage());
        dto.setLatitude(location.getLatitude());
        dto.setLongitude(location.getLongitude());
        return dto;
    }
}


