package com.case_managment_system.dto;

import com.case_managment_system.entity.Role;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    private String message; // For error messages like "Invalid email or password"
    private Long userId;    // For the user's ID
    private String token;   // The JWT token
    private Role role;    // ✅ Add this field for role (e.g., "ROLE_ADMIN")

    // Constructor for success
    public AuthResponse(String token, Long userId, Role role) {
        this.token = token;
        this.userId = userId;
        this.role = role;
    }

    // Constructor for error message
    public AuthResponse(String message) {
        this.message = message;
    }
}
