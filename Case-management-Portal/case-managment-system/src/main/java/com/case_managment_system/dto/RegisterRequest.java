package com.case_managment_system.dto;

import com.case_managment_system.entity.Role;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private Role role;  // Add this line to handle the user's role
}
