

package com.case_managment_system.controller;

import com.case_managment_system.dto.CaseRequestDTO;
import com.case_managment_system.dto.CaseResponseDTO;
import com.case_managment_system.entity.Case.InvestigationStatus;
import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.Officer;
import com.case_managment_system.entity.User;
import com.case_managment_system.service.CaseService;
import com.case_managment_system.service.DocumentService;
import com.case_managment_system.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/cases")
@RequiredArgsConstructor
public class CaseController {

    private final CaseService caseService;
    private final UserService userService;
    private final DocumentService documentService;

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<CaseResponseDTO> createCase(
            @RequestPart("data") CaseRequestDTO caseRequestDTO,
            @RequestPart(value = "files", required = false) List<MultipartFile> files,
            Principal principal) throws IOException {

        User user = getAuthenticatedUser(principal);
        if (user == null) return ResponseEntity.status(401).build();

        return ResponseEntity.ok(caseService.createCase(caseRequestDTO, user, files));
    }

    @GetMapping("/by-court/{courtId}")
    @PreAuthorize("hasAnyRole('ROLE_JUDGE', 'ROLE_ADMIN')")
    public ResponseEntity<List<CaseResponseDTO>> getCasesByCourt(@PathVariable Court courtId) {
        return ResponseEntity.ok(caseService.getCasesByCourtId(courtId));
    }

    @GetMapping("/by-thana/{thanaId}")
    @PreAuthorize("hasRole('ROLE_OFFICER')")
    public ResponseEntity<List<CaseResponseDTO>> getCasesByThana(
            @PathVariable Long thanaId,
            @RequestParam(required = false) InvestigationStatus status) {
        return ResponseEntity.ok(caseService.getCasesByThanaAndStatus(thanaId, status));
    }

    @GetMapping("/by-user")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<CaseResponseDTO>> getCasesByLoggedInUser(Principal principal) {
        User user = getAuthenticatedUser(principal);
        if (user == null) return ResponseEntity.status(401).build();

        return ResponseEntity.ok(caseService.getCasesByUser(user));
    }

    @PostMapping("/{caseId}/assign-thana")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<CaseResponseDTO> assignCaseToThana(
            @PathVariable Long caseId,
            @RequestParam Long thanaId) {
        return ResponseEntity.ok(caseService.assignCaseToThana(caseId, thanaId));
    }

    @GetMapping("/officer/thana-cases")
    @PreAuthorize("hasRole('ROLE_OFFICER') or hasRole('ROLE_USER')")
    public ResponseEntity<List<CaseResponseDTO>> getCasesForLoggedInOfficer(Principal principal) {
        User user = getAuthenticatedUser(principal);
        if (user == null) return ResponseEntity.status(401).build();

        Officer officer = userService.getOfficerByUserId(user.getId());
        if (officer == null || officer.getThana() == null) return ResponseEntity.status(403).body(List.of());

        return ResponseEntity.ok(caseService.getCasesByThanaAndStatus(officer.getThana().getId(), null));
    }

    private User getAuthenticatedUser(Principal principal) {
        if (principal == null) return null;
        return userService.getUserByEmail(principal.getName());
    }
    
   
}
