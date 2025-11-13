package com.case_managment_system.repository;

import com.case_managment_system.entity.DocumentUpload;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
@Repository
public interface DocumentUploadRepository extends JpaRepository<DocumentUpload, Long> {
List<DocumentUpload> findByCaseEntityId(Long caseId);
}