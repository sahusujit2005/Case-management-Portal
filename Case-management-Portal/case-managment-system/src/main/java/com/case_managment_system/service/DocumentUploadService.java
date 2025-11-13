

package com.case_managment_system.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.DocumentUpload;
import com.case_managment_system.entity.DocumentUpload.DocumentType;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.DocumentUploadRepository;
import com.case_managment_system.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.*;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class DocumentUploadService {

    private final DocumentUploadRepository documentUploadRepo;
    private final CaseRepository caseRepo;
    private final UserRepository userRepo;

    @Value("${file.upload-dir}")
    private String uploadDir;


    public DocumentUpload uploadDocument(Long caseId, String email, MultipartFile file,
                                     String documentName, DocumentType documentType) throws IOException {

    // Fetch case
    Case caseEntity = caseRepo.findById(caseId)
            .orElseThrow(() -> new EntityNotFoundException("Case not found with id: " + caseId));

    // Fetch user by email
    User user = userRepo.findByEmail(email)
            .orElseThrow(() -> new EntityNotFoundException("User not found with email: " + email));

        // Ensure upload directory exists
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Clean and validate original filename
        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());
        if (originalFilename.contains("..")) {
            throw new IOException("Invalid file path: " + originalFilename);
        }

        // Create unique filename
        String fileExtension = originalFilename.substring(originalFilename.lastIndexOf('.'));
        String uniqueFilename = UUID.randomUUID() + fileExtension;
        Path filePath = uploadPath.resolve(uniqueFilename);

        // Save the file to disk
        try (InputStream inputStream = file.getInputStream()) {
            Files.copy(inputStream, filePath, StandardCopyOption.REPLACE_EXISTING);
        }

        // Save metadata to database
        DocumentUpload document = DocumentUpload.builder()
                .caseEntity(caseEntity)
                .uploadedBy(user)
                .uploadedAt(LocalDateTime.now())
                .documentName(documentName)
                .filePath(filePath.toString())
                .type(documentType)
                .build();

        return documentUploadRepo.save(document);
    }

    public List<DocumentUpload> getAllDocuments() {
        return documentUploadRepo.findAll();
    }

    public DocumentUpload getDocumentById(Long id) {
        return documentUploadRepo.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Document not found"));
    }
}
