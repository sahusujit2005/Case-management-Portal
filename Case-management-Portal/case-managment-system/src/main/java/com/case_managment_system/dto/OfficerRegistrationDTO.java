package com.case_managment_system.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class OfficerRegistrationDTO {

    @NotBlank(message = "Name is required")

    private String name;
    @NotBlank(message = "Name is required")

    private String email;
    @NotBlank(message = "Name is required")
    private String password;
    private String rank;    // maps to OfficerRank
    private Long thanaId;
    private Long chowkiId;
   
    
}
