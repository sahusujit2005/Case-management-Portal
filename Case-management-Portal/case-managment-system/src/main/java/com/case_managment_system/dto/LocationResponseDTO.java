package com.case_managment_system.dto;


import lombok.Data;

@Data
public class LocationResponseDTO {
    private Long id;
    private String state;
    private String district;
    private String panchayat;
    private String village;
    private Double latitude;
    private Double longitude;
}
