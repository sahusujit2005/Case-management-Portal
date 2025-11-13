// package com.case_managment_system.dto;


// import java.time.LocalDateTime;

// public class ArrestOrderResponseDTO {
//     private Long id;
//     private Long caseId;
//     private String judgeName;
//     private String reason;
//     private LocalDateTime issuedAt;
//     private String status;

//     // Constructors
//     public ArrestOrderResponseDTO(Long id, Long caseId, String judgeName, String reason, LocalDateTime issuedAt, String status) {
//         this.id = id;
//         this.caseId = caseId;
//         this.judgeName = judgeName;
//         this.reason = reason;
//         this.issuedAt = issuedAt;
//         this.status = status;
//     }

//     public Long getId() {
//         return id;
//     }

//     public void setId(Long id) {
//         this.id = id;
//     }

//     public Long getCaseId() {
//         return caseId;
//     }

//     public void setCaseId(Long caseId) {
//         this.caseId = caseId;
//     }

//     public String getJudgeName() {
//         return judgeName;
//     }

//     public void setJudgeName(String judgeName) {
//         this.judgeName = judgeName;
//     }

//     public String getReason() {
//         return reason;
//     }

//     public void setReason(String reason) {
//         this.reason = reason;
//     }

//     public LocalDateTime getIssuedAt() {
//         return issuedAt;
//     }

//     public void setIssuedAt(LocalDateTime issuedAt) {
//         this.issuedAt = issuedAt;
//     }

//     public String getStatus() {
//         return status;
//     }

//     public void setStatus(String status) {
//         this.status = status;
//     }

// }


package com.case_managment_system.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ArrestOrderResponseDTO {
    private Long id;
    private CaseResponseDTO caseDetails;
    private String judgeName;
    private String reason;
    private LocalDateTime issuedAt;
    private String status;
    
}
