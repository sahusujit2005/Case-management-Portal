

package com.case_managment_system.controller;

import com.case_managment_system.dto.HearingDTO;
import com.case_managment_system.dto.HearingRequestDTO;
import com.case_managment_system.dto.HearingUpdateDTO;
import com.case_managment_system.entity.Hearing;
import com.case_managment_system.entity.User;
import com.case_managment_system.service.HearingService;
import com.case_managment_system.service.UserService;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api/hearings")
@RequiredArgsConstructor
public class HearingController {

    private final HearingService hearingService;
     private final UserService userService;

    @PostMapping
    public ResponseEntity<HearingDTO> scheduleHearing(@RequestBody HearingRequestDTO dto) {
        HearingDTO hearing = hearingService.scheduleHearing(dto);
        return ResponseEntity.ok(hearing);
    }

    @GetMapping("/case/{caseId}")
    public ResponseEntity<List<HearingDTO>> getCaseHearings(@PathVariable Long caseId) {
        return ResponseEntity.ok(hearingService.getCaseHearings(caseId));
    }

   @PutMapping("/{hearingId}")
public ResponseEntity<HearingDTO> updateHearing(
        @PathVariable Long hearingId,
        @RequestBody HearingUpdateDTO dto) {
    
    Hearing hearing = hearingService.getHearingById(hearingId); 
    Long caseId = hearing.getRelatedCase().getId();  
    HearingRequestDTO requestDTO = dto.toRequestDTO(caseId);
    
    HearingDTO hearingDTO = hearingService.updateHearing(hearingId, requestDTO);
    return ResponseEntity.ok(hearingDTO);
}

    @DeleteMapping("/{hearingId}")
    public ResponseEntity<Void> cancelHearing(@PathVariable Long hearingId) {
        hearingService.cancelHearing(hearingId);
        return ResponseEntity.noContent().build();
    }

     @GetMapping("/user")
    public ResponseEntity<List<HearingDTO>> getHearingsForUser() {
        // Get the logged-in user's details
        String username = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userService.getUserByEmail(username); // Assuming userService retrieves user details
        
        // Fetch hearings for the user
        List<HearingDTO> hearings = hearingService.getHearingsForUser(user);
        
        return ResponseEntity.ok(hearings);
    }

    
}
