
package com.case_managment_system.controller;
import com.case_managment_system.dto.*;
import com.case_managment_system.service.JudgeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/judge")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class JudgeController {
    private final JudgeService judgeService;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody RegisterJudgeRequest req) {
        judgeService.registerJudge(req);
        return ResponseEntity.status(HttpStatus.CREATED)
                             .body("Judge registered");
    }
    @GetMapping("/count")
    public ResponseEntity<Long> getJudgeCount() {
        return ResponseEntity.ok(judgeService.getJudgeCount());
    }
    
}
