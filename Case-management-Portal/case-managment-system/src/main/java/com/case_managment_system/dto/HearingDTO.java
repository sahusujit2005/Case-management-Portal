package com.case_managment_system.dto;


import com.case_managment_system.entity.Hearing;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class HearingDTO {
    private Long id;
    private LocalDateTime hearingDate;
    private String location;
    private Hearing.HearingType hearingType;
    private Long caseId;
}
