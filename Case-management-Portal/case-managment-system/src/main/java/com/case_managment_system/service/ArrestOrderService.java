
package com.case_managment_system.service;

import com.case_managment_system.dto.ArrestOrderResponseDTO;
import com.case_managment_system.dto.CaseResponseDTO;
import com.case_managment_system.entity.*;
import com.case_managment_system.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ArrestOrderService {

    @Autowired private ThanaRepository thanaRepo;
    @Autowired private CaseRepository caseRepo;
    @Autowired private JudgeRepository judgeRepository;
    @Autowired private ArrestOrderRepository orderRepo;
    @Autowired private OfficerRepository officerRepository;

    public ArrestOrder issueOrder(Long caseId, Long judgeId, String reason) {
        Case aCase = caseRepo.findById(caseId)
            .orElseThrow(() -> new IllegalArgumentException("Case not found"));
        Judge judge = judgeRepository.findById(judgeId)
            .orElseThrow(() -> new IllegalArgumentException("Judge not found"));

        List<Thana> candidates = thanaRepo.findByLocation_DistrictAndLocation_State(
            aCase.getIncidentLocation().getDistrict(),
            aCase.getIncidentLocation().getState()
        );

        Thana selected = candidates.get(0);

        ArrestOrder order = ArrestOrder.builder()
            .aCase(aCase)
            .issuedBy(judge)
            .sentTo(selected)
            .reason(reason)
            .issuedAt(LocalDateTime.now())
            .status(ArrestOrder.Status.PENDING)
            .build();

        return orderRepo.save(order);
    }

    public List<ArrestOrderResponseDTO> getOrdersForOfficer(Long userId) {
        Officer officer = officerRepository.findByUserId(userId)
            .orElseThrow(() -> new RuntimeException("Officer not found"));

        Long thanaId = officer.getThana().getId();

        List<ArrestOrder> orders = orderRepo.findBySentTo_Id(thanaId);

        return orders.stream().map(order -> ArrestOrderResponseDTO.builder()
            .id(order.getId())
            .caseDetails(mapCaseToDto(order.getACase()))
            .judgeName(order.getIssuedBy().getName())
            .reason(order.getReason())
            .issuedAt(order.getIssuedAt())
            .status(order.getStatus().name())
            .build()
        ).toList();
    }

    private CaseResponseDTO mapCaseToDto(Case c) {
        Location loc = c.getIncidentLocation();

        String locationSummary = (loc != null)
            ? formatLocation(loc)
            : "Location not specified";

        return CaseResponseDTO.builder()
            .id(c.getId())
            .title(c.getTitle())
            .description(c.getDescription())
            .locationSummary(locationSummary)
            .incidentDate(c.getIncidentDate())
            .filedDate(c.getFiledDate())
            .caseType(c.getCaseType() != null ? c.getCaseType().name() : null)
            .status(c.getStatus())
            .judgmentSummary(c.getJudgmentSummary())
            .courtName(c.getAssignedCourt() != null ? c.getAssignedCourt().getName() : null)

            // Filed by
            .userId(c.getFiledBy().getId())
            .filedByEmail(c.getFiledBy().getEmail())
            .filedByUsername(c.getFiledBy().getName())

            // Victim
            .victimName(c.getVictimName())
            .victimAddress(c.getVictimAddress())
            .victimPhone(c.getVictimPhone())
            .victimEmail(c.getVictimEmail())

            // Accused
            .accusedName(c.getAccusedName())
            .accusedAddress(c.getAccusedAddress())
            .accusedPhone(c.getAccusedPhone())
            .accusedEmail(c.getAccusedEmail())
            .build();
    }

    private String formatLocation(Location location) {
        return location.getVillage() + ", " +
               location.getPanchayat() + ", " +
               location.getDistrict() + ", " +
               location.getState();
    }
}
