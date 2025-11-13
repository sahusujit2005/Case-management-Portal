

package com.case_managment_system.controller;
import org.springframework.web.bind.annotation.RequestMapping;

import com.case_managment_system.dto.JudgmentRequest;
import com.case_managment_system.dto.JudgmentResponseDTO;
import com.case_managment_system.entity.Judgment;
import com.case_managment_system.entity.User;
import com.case_managment_system.entity.Judge;
import com.case_managment_system.repository.JudgeRepository;
import com.case_managment_system.service.JudgmentService;
import com.case_managment_system.service.UserService;

import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/judgments")
public class JudgmentController {

    @Autowired
    private JudgmentService judgmentService;

    @Autowired
    private JudgeRepository judgeRepo;
@Autowired
  private  UserService userService;


    @GetMapping("/{id}")
    public ResponseEntity<Judgment> getJudgmentById(@PathVariable Long id) {
        return judgmentService.getJudgmentById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<Judgment>> getJudgmentByCase(@PathVariable Long caseId) {
        List<Judgment> judgments = judgmentService.getJudgmentByCaseId(caseId);
        if (judgments.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(judgments);
    }

    @PostMapping
    public ResponseEntity<Judgment> giveJudgment(@RequestBody JudgmentRequest request) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName(); 
        Judge judge = judgeRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Judge not found with email: " + email));

        Judgment judgment = judgmentService.giveJudgment(
                request.getCaseId(),
                judge.getId(),
                request.getDecisionText()
        );

        return ResponseEntity.ok(judgment);
    }

    @GetMapping("/user")
public ResponseEntity<List<JudgmentResponseDTO>> getJudgmentsForLoggedInUser(Principal principal) {
    if (principal == null) {
        return ResponseEntity.status(401).build(); 
    }

    User user = userService.getUserByEmail(principal.getName());
    if (user == null) {
        return ResponseEntity.status(401).build();  
    }

    List<JudgmentResponseDTO> judgments = judgmentService.getJudgmentsForUser(user);
    if (judgments.isEmpty()) {
        return ResponseEntity.noContent().build();  
    }

    return ResponseEntity.ok(judgments);  
}

}
