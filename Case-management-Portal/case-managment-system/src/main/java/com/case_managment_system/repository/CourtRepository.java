package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.Court;

public interface CourtRepository extends JpaRepository<Court, Long> {
    List<Court> findByState(String state);
    List<Court> findAll(); 
    List<Court> findByStateAndType(String state, Court.CourtType type);




}
