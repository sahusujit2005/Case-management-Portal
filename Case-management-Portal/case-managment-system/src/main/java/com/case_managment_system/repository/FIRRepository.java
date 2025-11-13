package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.FIR;

public interface FIRRepository extends JpaRepository<FIR, Long> {
    List<FIR> findByaCase_Id(Long caseId);


}