package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Judgment;
public interface JudgmentRepository extends JpaRepository<Judgment, Long> {
    List<Judgment> findByaCase_Id(Long caseId);
     @Query("SELECT j FROM Judgment j WHERE j.aCase IN :cases")
    List<Judgment> findByACaseIn(@Param("cases") List<Case> cases);






}
