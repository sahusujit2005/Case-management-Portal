package com.case_managment_system.repository;


import com.case_managment_system.entity.District;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

@Repository
public interface DistrictRepository extends JpaRepository<District, Long> {
    @Query("SELECT DISTINCT d.state FROM District d")
    List<String> findDistinctStates();

    List<District> findByStateIgnoreCase(String state);
}
