package com.case_managment_system.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;

@Entity
public class Investigation {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "case_id")
    private Case relatedCase;
    private String investigatorName;

    private String officerNote;            // Officer's notes on investigation
    private String suspectStatement;       // Statement of suspect
    private String ipcSections;            // IPC sections applied
    private boolean chargesheetSubmitted;  // Whether the chargesheet is submitted
    private LocalDateTime chargesheetDate; // When chargesheet is submitted
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }
    public Case getRelatedCase() {
        return relatedCase;
    }
    public void setRelatedCase(Case relatedCase) {
        this.relatedCase = relatedCase;
    }
    public String getOfficerNote() {
        return officerNote;
    }
    public void setOfficerNote(String officerNote) {
        this.officerNote = officerNote;
    }
    public String getSuspectStatement() {
        return suspectStatement;
    }
    public void setSuspectStatement(String suspectStatement) {
        this.suspectStatement = suspectStatement;
    }
    public String getIpcSections() {
        return ipcSections;
    }
    public void setIpcSections(String ipcSections) {
        this.ipcSections = ipcSections;
    }
    public boolean isChargesheetSubmitted() {
        return chargesheetSubmitted;
    }
    public void setChargesheetSubmitted(boolean chargesheetSubmitted) {
        this.chargesheetSubmitted = chargesheetSubmitted;
    }
    public LocalDateTime getChargesheetDate() {
        return chargesheetDate;
    }
    public void setChargesheetDate(LocalDateTime chargesheetDate) {
        this.chargesheetDate = chargesheetDate;
    }
    public String getInvestigatorName() {
        return investigatorName;
    }
    public void setInvestigatorName(String investigatorName) {
        this.investigatorName = investigatorName;
    }

   
}

