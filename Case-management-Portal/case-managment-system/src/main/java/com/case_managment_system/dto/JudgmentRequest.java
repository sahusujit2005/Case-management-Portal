package com.case_managment_system.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class JudgmentRequest {
    @NotNull(message = "Case ID cannot be null")
    @Positive(message = "Case ID must be a positive number")
    private Long caseId;

    @NotNull(message = "Judge ID cannot be null")
    @Positive(message = "Judge ID must be a positive number")
    private Long judgeId;

    @NotNull(message = "Decision text cannot be null")
    private String decisionText;

    // Getters and setters
    public Long getCaseId() { return caseId; }
    public void setCaseId(Long caseId) { this.caseId = caseId; }

    public Long getJudgeId() { return judgeId; }
    public void setJudgeId(Long judgeId) { this.judgeId = judgeId; }

    public String getDecisionText() { return decisionText; }
    public void setDecisionText(String decisionText) { this.decisionText = decisionText; }
}

