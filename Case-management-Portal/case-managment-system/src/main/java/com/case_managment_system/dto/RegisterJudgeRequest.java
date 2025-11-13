package com.case_managment_system.dto;


import lombok.Data;

@Data
public class RegisterJudgeRequest {
    private String name;
    private String email;
    private String password;
    private Long courtId;
    private Long districtId;
    
}
