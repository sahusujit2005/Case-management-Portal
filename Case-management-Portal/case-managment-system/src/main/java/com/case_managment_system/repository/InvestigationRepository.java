package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.case_managment_system.dto.InvestigationResponseDTO;
import com.case_managment_system.entity.Investigation;

@Repository
public interface InvestigationRepository extends JpaRepository<Investigation, Long> {
    List<Investigation> findByRelatedCaseId(Long caseId);

    

//     @Query("SELECT i FROM Investigation i JOIN i.relatedCase c WHERE c.assignedCourt.id = :courtId AND i.chargesheetSubmitted = true")
// List<InvestigationResponseDTO> findSubmittedChargesheetsByCourtId(@Param("courtId") Long courtId);

@Query("SELECT i FROM Investigation i JOIN i.relatedCase c WHERE c.assignedCourt.id = :courtId AND i.chargesheetSubmitted = true")
List<Investigation> findSubmittedChargesheetsByCourtId(@Param("courtId") Long courtId);



}
