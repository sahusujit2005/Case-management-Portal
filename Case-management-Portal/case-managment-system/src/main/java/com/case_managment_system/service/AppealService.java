package com.case_managment_system.service;

import com.case_managment_system.entity.Appeal;
import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.Court.CourtType;
import com.case_managment_system.entity.Judgment;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.AppealRepository;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.CourtRepository;
import com.case_managment_system.repository.JudgmentRepository;
import com.case_managment_system.repository.UserRepository;

import jakarta.transaction.Transactional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;



@Service
public class AppealService {

    @Autowired
    private AppealRepository appealRepo;

    @Autowired
    private JudgmentRepository judgmentRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private CaseRepository caseRepo;

    @Autowired
    private CourtRepository courtRepo;
    @Transactional
    public Appeal fileAppeal(Long judgmentId, Long applicantId, String reason) {
        Judgment judgment = judgmentRepo.findById(judgmentId)
                .orElse(null);
        if (judgment == null) {
            throw new RuntimeException("Judgment not found.");
        }

        if (LocalDateTime.now().isAfter(judgment.getJudgmentDate().plusDays(30))) {
            throw new RuntimeException("Appeal period is over.");
        }

        User applicant = userRepo.findById(applicantId)
                .orElse(null);
        if (applicant == null) {
            throw new RuntimeException("User not found.");
        }

        Case originalCase = judgment.getACase(); // getter from Judgment
        Court currentCourt = originalCase.getAssignedCourt();

        CourtType nextCourtType = getNextCourtType(currentCourt.getType());

        if (nextCourtType == null) {
            throw new RuntimeException("No higher court available for further appeal.");
        }

        List<Court> higherCourts = courtRepo.findByStateAndType(currentCourt.getState(), nextCourtType);
        if (higherCourts.isEmpty()) {
            throw new RuntimeException("Higher court not found in the same state.");
        }
        Court higherCourt = higherCourts.get(0);
        

        // Update case's court
        originalCase.setAssignedCourt(higherCourt);
        caseRepo.save(originalCase);

        Appeal appeal = Appeal.builder()
                .reason(reason)
                .appealDate(LocalDateTime.now())
                .judgment(judgment)
                .applicant(applicant)
                .aCase(originalCase)
                .build();

        return appealRepo.save(appeal);
    }

    private CourtType getNextCourtType(CourtType currentType) {
        return switch (currentType) {
            case DISTRICT -> CourtType.HIGH;
            case HIGH -> CourtType.SUPREME;
            default -> null;
        };
    }
}

