package com.case_managment_system.repository;


import com.case_managment_system.entity.Judge;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface JudgeRepository extends JpaRepository<Judge, Long> {
    // You can define custom queries here if needed, for example:
    // Judge findByEmail(String email);
    Optional<Judge> findByEmail(String email);
    boolean existsByEmail(String email); // ✅ Add this line
    Optional<Judge> findById(Long id);



}
