
// package com.case_managment_system.dto;

// import java.time.LocalDateTime;

// public class InvestigationResponseDTO {
//     private Long investigationId;
//     private CaseResponseDTO caseInfo;
//     private CourtDTO courtInfo;
//     private Boolean chargesheetSubmitted;
//     private LocalDateTime chargesheetDate;

//     public InvestigationResponseDTO() {}

//     public InvestigationResponseDTO(Long investigationId, CaseResponseDTO caseInfo, CourtDTO courtInfo, Boolean chargesheetSubmitted, LocalDateTime chargesheetDate) {
//         this.investigationId = investigationId;
//         this.caseInfo = caseInfo;
//         this.courtInfo = courtInfo;
//         this.chargesheetSubmitted = chargesheetSubmitted;
//         this.chargesheetDate = chargesheetDate;
//     }
//     // getters & setters

//     public Long getInvestigationId() { return investigationId; }
//     public void setInvestigationId(Long investigationId) { this.investigationId = investigationId; }

//     public CaseResponseDTO getCaseInfo() { return caseInfo; }
//     public void setCaseInfo(CaseResponseDTO caseInfo) { this.caseInfo = caseInfo; }

//     public CourtDTO getCourtInfo() { return courtInfo; }
//     public void setCourtInfo(CourtDTO courtInfo) { this.courtInfo = courtInfo; }

//     public Boolean getChargesheetSubmitted() { return chargesheetSubmitted; }
//     public void setChargesheetSubmitted(Boolean chargesheetSubmitted) { this.chargesheetSubmitted = chargesheetSubmitted; }

//     public LocalDateTime getChargesheetDate() { return chargesheetDate; }
//     public void setChargesheetDate(LocalDateTime chargesheetDate) { this.chargesheetDate = chargesheetDate; }
// }


package com.case_managment_system.dto;

import java.time.LocalDateTime;

import lombok.Builder;
import lombok.Data;
@Data
@Builder
public class InvestigationResponseDTO {
    private Long investigationId;
    private CaseResponseDTO caseInfo;
    private CourtDTO courtInfo;
    private Boolean chargesheetSubmitted;
    private LocalDateTime chargesheetDate;

    private String investigatorName;

    private String officerNote;            // Officer's notes on investigation
    private String suspectStatement;       // Statement of suspect
    private String ipcSections;       

    // public InvestigationResponseDTO() {}

    // public InvestigationResponseDTO(Long investigationId, CaseResponseDTO caseInfo, CourtDTO courtInfo, Boolean chargesheetSubmitted, LocalDateTime chargesheetDate) {
    //     this.investigationId = investigationId;
    //     this.caseInfo = caseInfo;
    //     this.courtInfo = courtInfo;
    //     this.chargesheetSubmitted = chargesheetSubmitted;
    //     this.chargesheetDate = chargesheetDate;
    // }

    // public Long getInvestigationId() {
    //     return investigationId;
    // }

    // public void setInvestigationId(Long investigationId) {
    //     this.investigationId = investigationId;
    // }

    // public CaseResponseDTO getCaseInfo() {
    //     return caseInfo;
    // }

    // public void setCaseInfo(CaseResponseDTO caseInfo) {
    //     this.caseInfo = caseInfo;
    // }

    // public CourtDTO getCourtInfo() {
    //     return courtInfo;
    // }

    // public void setCourtInfo(CourtDTO courtInfo) {
    //     this.courtInfo = courtInfo;
    // }

    // public Boolean getChargesheetSubmitted() {
    //     return chargesheetSubmitted;
    // }

    // public void setChargesheetSubmitted(Boolean chargesheetSubmitted) {
    //     this.chargesheetSubmitted = chargesheetSubmitted;
    // }

    // public LocalDateTime getChargesheetDate() {
    //     return chargesheetDate;
    // }

    // public void setChargesheetDate(LocalDateTime chargesheetDate) {
    //     this.chargesheetDate = chargesheetDate;
    // }
}
