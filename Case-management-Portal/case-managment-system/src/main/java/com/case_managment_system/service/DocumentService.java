package com.case_managment_system.service;

import com.case_managment_system.entity.Document;
import com.case_managment_system.repository.DocumentRepository;
import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DocumentService {

    private final DocumentRepository documentRepository;

    public Document saveDocument(Document document) {
        return documentRepository.save(document);
    }

    public Document getDocumentById(Long id) {
        return documentRepository.findById(id)
                .orElseThrow();
    }
public List<Document> getDocumentsByCaseId(Long caseId) {
    return documentRepository.findByRelatedCase_Id(caseId);
}
 
}