package com.case_managment_system.dto;

import com.case_managment_system.entity.Address;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ProfileDTO {
    private Long id;
    private String fullName;
    private String phone;
    private String gender;
    private Address address;
    private String imageUrl;
    private String email;

    
}