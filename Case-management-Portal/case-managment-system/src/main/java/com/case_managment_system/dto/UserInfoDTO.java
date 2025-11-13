package com.case_managment_system.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserInfoDTO {
    private Long userId;
    private String name;
    private String email;
    private String role;
    private String rank;      // Only for officers
    private String thana;     // Only for officers
    private String chowki;    // Only for officers
}
