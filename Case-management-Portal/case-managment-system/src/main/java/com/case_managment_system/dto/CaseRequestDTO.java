// // package com.case_managment_system.dto;

// // import lombok.Data;
// // import java.time.LocalDate;
// // import java.util.List;

// // import com.case_managment_system.entity.Case.CaseStatus;

// // import jakarta.validation.constraints.NotNull;

// // @Data
// // public class CaseRequestDTO {
// //     private String title;
// //     private String description;
// //     private LocationRequestDTO incidentLocation;  // Incident location details
// //     private LocalDate incidentDate;
// //     private Long filedByUserId;
// //     private String victimName;
// //     private String victimAddress;
// //     private String victimPhone;
// //     private String victimEmail;
// //     private String accusedName;
// //     private String accusedDetails;
// //     private String accusedAddress;
// //     private String accusedPhone;
// //     private String accusedEmail;
// //     private CaseStatus status;
// //     private List<String> attachedDocuments;  // Ensure this is here
// //     private String judgmentSummary;
// //     @NotNull(message = "Case type is required")
// //     private String caseType;
// // }



// package com.case_managment_system.dto;

// import com.case_managment_system.entity.Thana;
// import com.case_managment_system.entity.Case.CaseStatus;
// import com.case_managment_system.entity.Case.InvestigationStatus;
// import lombok.Data;
// import java.time.LocalDate;
// import java.util.List;
// import jakarta.validation.constraints.NotNull;

// @Data
// public class CaseRequestDTO {
//     private String title;
//     private String description;
//     private LocationRequestDTO incidentLocation;
//     private LocalDate incidentDate;
//     private Long filedByUserId;
//     private String victimName;
//     private String victimAddress;
//     private String victimPhone;
//     private String victimEmail;
//     private String accusedName;
//     private String accusedDetails;
//     private String accusedAddress;
//     private String accusedPhone;
//     private String accusedEmail;
//     private CaseStatus status;
//     private List<String> attachedDocuments;
//     private String judgmentSummary;
    
//     @NotNull(message = "Case type is required")
//     private String caseType;
    
//     // Add InvestigationStatus with default value
//     private InvestigationStatus investigationStatus = InvestigationStatus.PENDING;
// }



package com.case_managment_system.dto;

import com.case_managment_system.entity.Case.CaseStatus;
import com.case_managment_system.entity.Case.InvestigationStatus;
import lombok.Data;
import java.time.LocalDate;
import java.util.List;
import jakarta.validation.constraints.NotNull;

@Data
public class CaseRequestDTO {
    private String title;
    private String description;
    private LocationRequestDTO incidentLocation;
    private LocalDate incidentDate;
    private String victimName;
    private String victimAddress;
    private String victimPhone;
    private String victimEmail;
    private String accusedName;
    private String accusedDetails;
    private String accusedAddress;
    private String accusedPhone;
    private String accusedEmail;
    private CaseStatus status;
    private List<String> attachedDocuments;
    private String judgmentSummary;
    
    @NotNull(message = "Case type is required")
    private String caseType;
    
    private InvestigationStatus investigationStatus = InvestigationStatus.PENDING;
    
    // Change from Thana object to Thana ID
    private Long assignedThanaId;  // Instead of Thana object
}