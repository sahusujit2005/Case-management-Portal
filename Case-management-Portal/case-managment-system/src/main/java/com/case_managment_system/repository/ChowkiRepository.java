package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.Chowki;

public interface ChowkiRepository extends JpaRepository<Chowki, Long> {
    List<Chowki> findByThanaId(Long thanaId);

    
}
