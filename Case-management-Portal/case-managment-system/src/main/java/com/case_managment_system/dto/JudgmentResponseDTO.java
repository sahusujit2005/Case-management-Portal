package com.case_managment_system.dto;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class JudgmentResponseDTO {
    private Long id;
    private Long caseId;
    private Long judgeId;
    private String judgeName;
    private String decision;
    private LocalDateTime judgmentDate;
}
