package com.case_managment_system.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.case_managment_system.dto.InvestigationResponseDTO;
import com.case_managment_system.entity.Investigation;
import com.case_managment_system.service.InvestigationService;
import com.case_managment_system.service.JudgeService;

@RestController
@RequestMapping("/api/investigations")
public class InvestigationController {

    @Autowired
    private InvestigationService investigationService;

    @Autowired
    private JudgeService judgeService;

    @PostMapping("/{caseId}")
    public ResponseEntity<Investigation> createInvestigation(
            @PathVariable Long caseId, @RequestBody Investigation investigationDetails) {
        Investigation investigation = investigationService.createInvestigation(caseId, investigationDetails);
        return ResponseEntity.ok(investigation);
    }

    @PostMapping("/{id}/submit-chargesheet")
    public ResponseEntity<Void> submitChargesheet(@PathVariable Long id) {
        investigationService.submitChargesheet(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<Investigation>> getInvestigationsByCaseId(@PathVariable Long caseId) {
        List<Investigation> investigations = investigationService.getInvestigationsByCaseId(caseId);
        return ResponseEntity.ok(investigations);
    }


    @GetMapping
    public List<Investigation> getAllInvestigations() {
        return investigationService.getAllInvestigations();
    }

     @GetMapping("/judge/{judgeId}")
    public ResponseEntity<List<InvestigationResponseDTO>> getChargesheetsForJudge(@PathVariable Long judgeId) {
        Long courtId = judgeService.getCourtIdByJudgeId(judgeId);
        List<InvestigationResponseDTO> investigations = investigationService.getSubmittedChargesheetsByCourtId(courtId);
        return ResponseEntity.ok(investigations);
    }
    

}
