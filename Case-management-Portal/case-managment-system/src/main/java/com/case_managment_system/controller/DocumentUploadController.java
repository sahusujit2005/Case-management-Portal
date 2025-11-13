package com.case_managment_system.controller;

import com.case_managment_system.entity.DocumentUpload;
import com.case_managment_system.entity.DocumentUpload.DocumentType;
import com.case_managment_system.service.DocumentUploadService;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.RequestMapping;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.core.io.Resource;
import java.io.IOException;
import java.nio.file.Paths;
import java.security.Principal;
import java.util.List;
import java.nio.file.Path;

@RestController
@RequestMapping("/api/doc")
@RequiredArgsConstructor
public class DocumentUploadController {

    private final DocumentUploadService documentService;

    @Value("${file.upload-dir}")
    private String uploadDir;

@PostMapping("/upload")
public ResponseEntity<?> uploadDocument(@RequestParam("caseId") Long caseId,
                                        @RequestParam("file") MultipartFile file,
                                        @RequestParam("documentName") String documentName,
                                        @RequestParam("documentType") DocumentType documentType,
                                        Principal principal) {
    try {
        // Extract user email/username from JWT token (usually email is the subject)
        String email = principal.getName();
        DocumentUpload savedDoc = documentService.uploadDocument(caseId, email, file, documentName, documentType);
        return ResponseEntity.ok(savedDoc);
    } catch (IOException e) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body("File upload failed: " + e.getMessage());
    } catch (Exception e) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body("Error: " + e.getMessage());
    }
}


@GetMapping("/image/{fileName}")
    public ResponseEntity<Resource> getProfileImage(@PathVariable String fileName) throws IOException {
        Path filePath = Paths.get(uploadDir + "/" + fileName);
        Resource resource = new UrlResource(filePath.toUri());
        
        if (resource.exists()) {
            return ResponseEntity.ok()
                    .header("Content-Type", "image/png")  // Update this to your file's mime type
                    .body(resource);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    @GetMapping
    public ResponseEntity<List<DocumentUpload>> getAllDocuments() {
        return ResponseEntity.ok(documentService.getAllDocuments());
    }

    @GetMapping("/{id}")
    public ResponseEntity<DocumentUpload> getDocumentById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getDocumentById(id));
    }
}

