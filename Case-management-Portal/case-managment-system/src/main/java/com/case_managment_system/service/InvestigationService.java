


package com.case_managment_system.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.case_managment_system.dto.CaseResponseDTO;
import com.case_managment_system.dto.CourtDTO;
import com.case_managment_system.dto.InvestigationResponseDTO;
import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Case.CaseStatus;
import com.case_managment_system.entity.Case.CaseType;
import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.Investigation;
import com.case_managment_system.entity.LocationForThana;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.InvestigationRepository;

@Service
public class InvestigationService {

    @Autowired
    private InvestigationRepository investigationRepository;

    @Autowired
    private CaseRepository caseRepository;

    /** Link a new Investigation to a Case */
    public Investigation createInvestigation(Long caseId, Investigation investigationDetails) {
        Case c = caseRepository.findById(caseId)
            .orElseThrow(() -> new RuntimeException("Case not found: " + caseId));
        investigationDetails.setRelatedCase(c);
        return investigationRepository.save(investigationDetails);
    }

    /** Submit chargesheet: mark investigation + update Case */
    public void submitChargesheet(Long investigationId) {
        Investigation inv = investigationRepository.findById(investigationId)
            .orElseThrow(() -> new RuntimeException("Investigation not found: " + investigationId));

        if (Boolean.TRUE.equals(inv.isChargesheetSubmitted())) {
            throw new IllegalStateException("Already submitted");
        }

        inv.setChargesheetSubmitted(true);
        inv.setChargesheetDate(LocalDateTime.now());
        investigationRepository.save(inv);

        Case c = inv.getRelatedCase();
        if (c != null) {
            c.setStatus(CaseStatus.CHARGESHEET_FILED);
            c.setCaseType(CaseType.UNSPECIFIED);        // or whichever default
            caseRepository.save(c);
        }
    }

    /** Raw fetch by case */
    public List<Investigation> getInvestigationsByCaseId(Long caseId) {
        return investigationRepository.findByRelatedCaseId(caseId);
    }

    /** Raw fetch all */
    public List<Investigation> getAllInvestigations() {
        return investigationRepository.findAll();
    }

    /** Fetch submitted chargesheets for judge’s court, mapped to DTO */
    public List<InvestigationResponseDTO> getSubmittedChargesheetsByCourtId(Long courtId) {
        return investigationRepository.findSubmittedChargesheetsByCourtId(courtId).stream()
            .map(this::toDTO)
            .collect(Collectors.toList());
    }
    private InvestigationResponseDTO toDTO(Investigation inv) {
        Case c = inv.getRelatedCase();
        Court ct = c.getAssignedCourt();
    
        String thanaLoc = null;
        if (c.getAssignedThana() != null) {
            LocationForThana loc = c.getAssignedThana().getLocation();
            if (loc != null) {
                thanaLoc = loc.getDistrict() + ", " + loc.getState();
            }
        }
    
        CaseResponseDTO caseDTO = CaseResponseDTO.builder()
            .id(c.getId())
            .title(c.getTitle())
            .description(c.getDescription())
            .incidentDate(c.getIncidentDate())
            .filedDate(c.getFiledDate())
            .caseType(c.getCaseType().name())
            .status(c.getStatus())
            .judgmentSummary(c.getJudgmentSummary())
            .locationSummary(c.getIncidentLocation().toString())
            .userId(c.getFiledBy().getId())
            .filedByEmail(c.getFiledBy().getEmail())
            .filedByUsername(c.getFiledBy().getName())
            .thanaId(c.getAssignedThana().getId())
            .thanaName(c.getAssignedThana().getName())
            .thanaLocation(thanaLoc)
            .courtId(ct.getId())
            .courtName(ct.getName())
            .investigationStatus(c.getInvestigationStatus())
            .victimName(c.getVictimName())
            .victimAddress(c.getVictimAddress())
            .victimPhone(c.getVictimPhone())
            .victimEmail(c.getVictimEmail())
            .accusedName(c.getAccusedName())
            .accusedDetails(c.getAccusedDetails())
            .accusedAddress(c.getAccusedAddress())
            .accusedPhone(c.getAccusedPhone())
            .accusedEmail(c.getAccusedEmail())
            .attachedDocuments(null)  // Add documents if needed
            .build();
    
        CourtDTO courtDTO = CourtDTO.builder()
            .id(ct.getId())
            .name(ct.getName())
            .type(ct.getType())
            .state(ct.getState())
            .latitude(ct.getLatitude())
            .longitude(ct.getLongitude())
            .build();
    
        return InvestigationResponseDTO.builder()
            .investigationId(inv.getId())
            .caseInfo(caseDTO)
            .courtInfo(courtDTO)
            .chargesheetSubmitted(inv.isChargesheetSubmitted())
            .chargesheetDate(inv.getChargesheetDate())
            // NEW FIELDS BELOW
            .investigatorName(inv.getInvestigatorName())
            .officerNote(inv.getOfficerNote())
            .suspectStatement(inv.getSuspectStatement())
            .ipcSections(inv.getIpcSections())
            .build();
    }
    
}
