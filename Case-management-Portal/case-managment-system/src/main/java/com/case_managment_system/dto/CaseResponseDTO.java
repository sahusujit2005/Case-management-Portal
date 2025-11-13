

// package com.case_managment_system.dto;

// import com.case_managment_system.entity.Case.CaseStatus;
// import lombok.Builder;
// import lombok.Data;
// import java.time.LocalDate;
// import java.util.List;

// @Data
// @Builder
// public class CaseResponseDTO {
//     private Long id;
//     private String title;
//     private String description;
//     private LocalDate incidentDate;
//     private LocalDate filedDate;
//     private String caseType;
//     private CaseStatus status;
//     private String judgmentSummary;
//         private String locationSummary;

//     // Thana information
//          private Long userId;
//          private String filedByEmail;
//          private String filedByUsername;
         

//     private Long thanaId;
//     private String thanaName;
//     private String thanaLocation;
    
//     // Court information
//     private Long courtId;
//     private String courtName;
    
//     private String investigationStatus;
    
//     // Victim and accused details
//     private String victimName;
//     private String victimAddress;
//     private String victimPhone;
//     private String victimEmail;
//     private String accusedName;
//     private String accusedDetails;
//     private String accusedAddress;
//     private String accusedPhone;
//     private String accusedEmail;
    
//     private List<DocumentResponseDTO> attachedDocuments;
// }


package com.case_managment_system.dto;

import com.case_managment_system.entity.Case.CaseStatus;
import com.case_managment_system.entity.Case.InvestigationStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.util.List;

@Data
@Builder
public class CaseResponseDTO {
    private Long id;
    private String title;
    private String description;
    private LocalDate incidentDate;
    private LocalDate filedDate;
    private String caseType;
    private CaseStatus status;
    private String judgmentSummary;
    private String locationSummary;

    // Filed‐by info
    private Long userId;
    private String filedByEmail;
    private String filedByUsername;

    // Thana info
    private Long thanaId;
    private String thanaName;
    private String thanaLocation;

    // Court info
    private Long courtId;
    private String courtName;

    // Investigation status as enum
    private InvestigationStatus investigationStatus;

    // Victim & accused
    private String victimName;
    private String victimAddress;
    private String victimPhone;
    private String victimEmail;
    private String accusedName;
    private String accusedDetails;
    private String accusedAddress;
    private String accusedPhone;
    private String accusedEmail;

    private List<DocumentResponseDTO> attachedDocuments;
}
