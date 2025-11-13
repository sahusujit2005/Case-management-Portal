package com.case_managment_system.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.case_managment_system.entity.Document;

public interface DocumentRepository extends JpaRepository<Document, Long> {
    @Query("SELECT d FROM Document d WHERE d.relatedCase.id = :caseId")
    List<Document> findByRelatedCase_Id(Long caseId);



}
