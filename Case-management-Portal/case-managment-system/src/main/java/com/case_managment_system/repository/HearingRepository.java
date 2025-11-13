package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.case_managment_system.entity.Hearing;

public interface HearingRepository extends JpaRepository<Hearing, Long> {
    // List<Hearing> findByRelatedCaseId(Long caseId);
    // boolean existsByRelatedCaseIdAndHearingDate(Long caseId, LocalDateTime hearingDate);
    List<Hearing> findByRelatedCaseIdOrderByHearingDateDesc(Long caseId);

}
