package com.case_managment_system.repository;


import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.EventEntity;

public interface EventRepository extends JpaRepository<EventEntity, Long> {
List<EventEntity> findByDate(LocalDate date);

}
