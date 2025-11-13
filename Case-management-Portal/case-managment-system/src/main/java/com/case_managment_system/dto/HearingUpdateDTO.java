package com.case_managment_system.dto;

import java.time.LocalDateTime;

public class HearingUpdateDTO {

    private LocalDateTime newDate;
    private String newLocation;

    // Getters and Setters
    public LocalDateTime getNewDate() {
        return newDate;
    }

    public void setNewDate(LocalDateTime newDate) {
        this.newDate = newDate;
    }

    public String getNewLocation() {
        return newLocation;
    }

    public void setNewLocation(String newLocation) {
        this.newLocation = newLocation;
    }

    // Method to convert HearingUpdateDTO to HearingRequestDTO, using the caseId
    public HearingRequestDTO toRequestDTO(Long caseId) {
        HearingRequestDTO requestDTO = new HearingRequestDTO();
        requestDTO.setHearingDate(this.newDate);
        requestDTO.setLocation(this.newLocation);
        requestDTO.setCaseId(caseId);  // Set the caseId here
        return requestDTO;
    }
}
