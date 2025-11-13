


package com.case_managment_system.service;

import com.case_managment_system.dto.JudgmentResponseDTO;
import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Judgment;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.JudgmentRepository;
import com.case_managment_system.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class JudgmentService {

    @Autowired
    private JudgmentRepository judgmentRepo;

    @Autowired
    private CaseRepository caseRepo;

    @Autowired
    private UserRepository userRepo;

    public Judgment giveJudgment(Long caseId, Long judgeId, String decisionText) {
        Case aCase = caseRepo.findById(caseId)
                .orElseThrow(() -> new RuntimeException("Case not found"));

        User judge = userRepo.findById(judgeId)
                .orElseThrow(() -> new RuntimeException("Judge not found"));

        if (aCase.getStatus() != Case.CaseStatus.OPEN) {
            throw new RuntimeException("Case already closed.");
        }

        Judgment judgment = Judgment.builder()
                .aCase(aCase)
                .judge(judge)
                .decision(decisionText)
                .judgmentDate(LocalDateTime.now())
                .build();

        Judgment saved = judgmentRepo.save(judgment);

        aCase.setStatus(Case.CaseStatus.CLOSED);
        caseRepo.save(aCase);

        return saved;
    }



    // Fetch judgment by its ID
    public Optional<Judgment> getJudgmentById(Long id) {
        return judgmentRepo.findById(id); 
    }

    public List<Judgment> getJudgmentByCaseId(Long caseId) {
        return judgmentRepo.findByaCase_Id(caseId);  
    }



public List<JudgmentResponseDTO> getJudgmentsForUser(User user) {
    List<Case> cases = caseRepo.findByFiledBy(user);  
    List<Judgment> judgments = judgmentRepo.findByACaseIn(cases);  

    return judgments.stream()
            .map(judgment -> new JudgmentResponseDTO(
                    judgment.getId(),
                    judgment.getACase().getId(), 
                    judgment.getJudge().getId(),
                    judgment.getJudge().getName(),
                    judgment.getDecision(),
                    judgment.getJudgmentDate()
            ))
            .toList();
}


}
