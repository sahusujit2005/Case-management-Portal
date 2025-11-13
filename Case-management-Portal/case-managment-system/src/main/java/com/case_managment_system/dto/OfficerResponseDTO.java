package com.case_managment_system.dto;

import lombok.Data;

@Data
public class OfficerResponseDTO {
    private Long officerId;
    private String name;
    private String email;
    private String securityRole;  
    private String policeRank;     
    private Long thanaId;
    private Long chowkiId;
}
