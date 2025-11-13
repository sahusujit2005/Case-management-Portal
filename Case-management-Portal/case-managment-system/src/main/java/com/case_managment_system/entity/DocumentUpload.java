package com.case_managment_system.entity;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DocumentUpload {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "`case`", nullable = false)
    @JsonIgnore
    private Case caseEntity;  

    private String documentName;
    private String filePath;  
    private LocalDateTime uploadedAt; 
    @ManyToOne
@JoinColumn(name = "uploaded_by") 
    private User uploadedBy;  

    @Enumerated(EnumType.STRING)
    private DocumentType type; 
    
    public enum DocumentType {
    IDENTITY_PROOF,
    CASE_FORM,
    COURT_FEES,
    EVIDENCE,
    POWER_OF_ATTORNEY,
    AFFIDAVIT,
    MEDICAL_REPORT,
    MARRIAGE_CERTIFICATE,
    JUDGMENT_COPY,
    CONTRACTUAL_DOCS,
    TAX_DOCUMENTS
}
}
