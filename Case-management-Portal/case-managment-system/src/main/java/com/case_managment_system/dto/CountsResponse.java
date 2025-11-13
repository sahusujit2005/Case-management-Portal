package com.case_managment_system.dto;


import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CountsResponse {
    private long totalUsers;
    private long totalJudges;
}
