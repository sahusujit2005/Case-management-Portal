package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.Thana;

public interface ThanaRepository extends JpaRepository<Thana, Long> {
    // List<Thana> findByLocation(LocationForThana location);
    List<Thana> findByLocation_DistrictAndLocation_State(String district, String state);

    // List<Thana> findByLocation(Location location);
    List<Thana> findByAndDistrictAndState( String district, String state);


    
}
