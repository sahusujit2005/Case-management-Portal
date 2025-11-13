package com.case_managment_system.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.Thana;
import com.case_managment_system.entity.User;

import java.util.List;

public interface CaseRepository extends JpaRepository<Case, Long> {
    List<Case> findByFiledById(Long user);
    List<Case> findByFiledBy(User user);
    //     List<Case> findByAssignedCourt(Court court);


    // In CaseRepository.java
List<Case> findByAssignedThana_Id(Long thanaId);

List<Case> findByAssignedThana_IdAndInvestigationStatus(Long thanaId, Case.InvestigationStatus status);

List<Case> findByInvestigationStatus(Case.InvestigationStatus status);

    List<Case> findByAssignedThana(Thana thana);
    List<Case> findByAssignedCourt(Court court);


}
