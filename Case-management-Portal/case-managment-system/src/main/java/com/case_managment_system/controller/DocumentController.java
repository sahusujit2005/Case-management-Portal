

package com.case_managment_system.controller;

import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Document;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.UserRepository;
import com.case_managment_system.service.DocumentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequiredArgsConstructor
public class DocumentController {

    private final DocumentService documentService;
    private final UserRepository userRepository;
    private final CaseRepository caseRepository;
    @PostMapping("/upload")
public ResponseEntity<?> uploadFile(
        @RequestParam("file") MultipartFile file,
        @RequestParam("userId") Long userId,
        @RequestParam("caseId") Long caseId) {
    
    if (file.isEmpty()) {
        return ResponseEntity.badRequest().body("File is empty.");
    }

    // Validate file type (for example, allowing only PDFs and images)
    String fileType = file.getContentType();
    if (fileType == null || (!fileType.startsWith("image") && !fileType.equals("application/pdf"))) {
        return ResponseEntity.badRequest().body("Invalid file type. Only PDF and image files are allowed.");
    }

    try {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Case caseEntity = caseRepository.findById(caseId)
                .orElseThrow(() -> new RuntimeException("Case not found"));

        Document document = Document.builder()
                .fileName(file.getOriginalFilename())
                .fileType(file.getContentType())
                .fileSize(file.getSize())
                .data(file.getBytes())
                .uploadedAt(LocalDateTime.now())
                .uploadedBy(user)
                .relatedCase(caseEntity)
                .build();

        Document savedDoc = documentService.saveDocument(document);
        
        return ResponseEntity.ok(savedDoc.getId()); // Return document ID for frontend
    } catch (IOException e) {
        return ResponseEntity.status(500).body("File upload failed due to server error.");
    } catch (RuntimeException e) {
        return ResponseEntity.status(404).body(e.getMessage());
    }
}


    @GetMapping("/{id}")
    public ResponseEntity<byte[]> getFile(@PathVariable Long id) {
        Document document = documentService.getDocumentById(id);
        
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(document.getFileType()))
                .header(HttpHeaders.CONTENT_DISPOSITION, 
                        "inline; filename=\"" + document.getFileName() + "\"")
                .body(document.getData());
    }

    @GetMapping("/case/{caseId}")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<Document>> getDocumentsByCaseId(@PathVariable Long caseId) {
        System.out.println("Fetching documents for case ID: " + caseId);
        List<Document> documents = documentService.getDocumentsByCaseId(caseId);
        return ResponseEntity.ok(documents);
    }
    

    
}