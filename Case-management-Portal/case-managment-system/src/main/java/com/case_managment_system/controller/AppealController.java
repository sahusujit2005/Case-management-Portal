package com.case_managment_system.controller;

import com.case_managment_system.entity.Appeal;
import com.case_managment_system.service.AppealService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/appeals")
public class AppealController {

    @Autowired
    private AppealService appealService;

        @PostMapping("/file")
public ResponseEntity<?> fileAppeal(
        @RequestParam Long judgmentId,
        @RequestParam Long applicantId,
        @RequestParam String reason) {
    try {
        System.out.println("Received appeal request: Judgment ID: " + judgmentId + ", Applicant ID: " + applicantId + ", Reason: " + reason);
        Appeal appeal = appealService.fileAppeal(judgmentId, applicantId, reason);
        return ResponseEntity.ok(appeal);
    } catch (RuntimeException ex) {
        System.err.println("Error during appeal filing: " + ex.getMessage());
        return ResponseEntity.badRequest().body(ex.getMessage());
    }
}

    }
    

