package com.case_managment_system.dto;


import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class LocationRequestDTO {
    private String state;
    private String district;
    private String panchayat;
    private String village;
   @NotNull private Double latitude;
    @NotNull  private Double longitude;

}
