package com.case_managment_system.repository;

import com.case_managment_system.entity.Location;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface LocationRepository extends JpaRepository<Location, Long> {
    Optional<Location> findByStateAndDistrictAndPanchayatAndVillage(String state, String district, String panchayat, String village);

}
