


package com.case_managment_system.service;

import com.case_managment_system.dto.*;
import com.case_managment_system.entity.*;
import com.case_managment_system.entity.Case.*;
import com.case_managment_system.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class CaseService {
    private final CaseRepository caseRepository;
    private final LocationRepository locationRepository;
    private final DocumentRepository documentRepository;
    private final ThanaRepository thanaRepository;
    private final CourtService courtService;
    private final UserRepository userRepository;

    @Transactional
public CaseResponseDTO createCase(CaseRequestDTO dto, User currentUser, List<MultipartFile> files) throws IOException {
    Location location = new Location(
        dto.getIncidentLocation().getState(),
        dto.getIncidentLocation().getDistrict(),
        dto.getIncidentLocation().getPanchayat(),
        dto.getIncidentLocation().getVillage(),
        dto.getIncidentLocation().getLatitude(),
        dto.getIncidentLocation().getLongitude()
    );
    location = locationRepository.save(location);

    // Handle Thana assignment
    Thana assignedThana = null;
    if (dto.getAssignedThanaId() != null) {
        assignedThana = thanaRepository.findById(dto.getAssignedThanaId())
            .orElseThrow(() -> new IllegalArgumentException("Thana not found with ID: " + dto.getAssignedThanaId()));
    }

    Case caseEntity = Case.builder()
        .title(dto.getTitle())
        .description(dto.getDescription())
        .incidentLocation(location)
        .incidentDate(dto.getIncidentDate())
        .filedBy(currentUser)
        .victimName(dto.getVictimName())
        .victimAddress(dto.getVictimAddress())
        .victimPhone(dto.getVictimPhone())
        .victimEmail(dto.getVictimEmail())
        .accusedDetails(dto.getAccusedDetails())
        .accusedName(dto.getAccusedName())
        .accusedAddress(dto.getAccusedAddress())
        .accusedPhone(dto.getAccusedPhone())
        .accusedEmail(dto.getAccusedEmail())
        .status(dto.getStatus() != null ? dto.getStatus() : CaseStatus.OPEN)
        .caseType(CaseType.valueOf(dto.getCaseType().toUpperCase()))
        .investigationStatus(dto.getInvestigationStatus())
        .filedDate(LocalDate.now())
        .judgmentSummary(dto.getJudgmentSummary())
        .assignedThana(assignedThana)
        .build();

    Case savedCase = caseRepository.save(caseEntity);

    // If Thana wasn't specified, find the nearest one
    if (assignedThana == null) {
        assignToNearestThana(savedCase, location);
    } else {
        savedCase.setInvestigationStatus(InvestigationStatus.UNDER_INVESTIGATION);
    }

    // Rest of your method remains the same...
    Optional<Court> nearestCourt = courtService.findNearestCourt(
        location.getLatitude(), 
        location.getLongitude(), 
        location.getState(), 
        dto.getCaseType()
    );
    savedCase.setAssignedCourt(nearestCourt.orElse(null));

    // Handle documents...
    if (files != null && !files.isEmpty()) {
        List<Document> docs = files.stream().map(file -> {
            try {
                return Document.builder()
                    .fileName(file.getOriginalFilename())
                    .fileType(file.getContentType())
                    .fileSize(file.getSize())
                    .data(file.getBytes())
                    .uploadedAt(LocalDateTime.now())
                    .uploadedBy(currentUser)
                    .relatedCase(savedCase)
                    .build();
            } catch (IOException e) {
                throw new RuntimeException("Failed to process file: " + file.getOriginalFilename(), e);
            }
        }).map(documentRepository::save)
          .collect(Collectors.toList());
        savedCase.setDocuments(docs);
    }

    return mapToDTO(caseRepository.save(savedCase));
}

    private void assignToNearestThana(Case caseEntity, Location location) {
        List<Thana> thanas = thanaRepository.findByLocation_DistrictAndLocation_State(
            location.getDistrict(),
            location.getState()
        );

        if (!thanas.isEmpty()) {
            Thana nearestThana = thanas.stream()
                .min(Comparator.comparingDouble(t ->
                    haversine(
                        location.getLatitude(), location.getLongitude(),
                        t.getLocation().getLatitude(), t.getLocation().getLongitude()
                    )
                ))
                .orElse(null);
            
            caseEntity.setAssignedThana(nearestThana);
            caseEntity.setInvestigationStatus(
                nearestThana != null ? 
                InvestigationStatus.UNDER_INVESTIGATION : 
                InvestigationStatus.PENDING
            );
        }
    }

    /**
     * Calculate distance between two points in latitude and longitude
     * @param lat1 Latitude of point 1
     * @param lon1 Longitude of point 1
     * @param lat2 Latitude of point 2
     * @param lon2 Longitude of point 2
     * @return Distance in kilometers
     */
    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371; // Radius of the earth in km
        
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        
        return R * c;
    }

    private CaseResponseDTO mapToDTO(Case caseEntity) {
        return CaseResponseDTO.builder()
            .id(caseEntity.getId())
            .title(caseEntity.getTitle())
            .description(caseEntity.getDescription())
            .incidentDate(caseEntity.getIncidentDate())
            .filedDate(caseEntity.getFiledDate())
            .caseType(caseEntity.getCaseType() != null ? caseEntity.getCaseType().name() : null)
            .status(caseEntity.getStatus())
            // .investigationStatus(
            //     caseEntity.getInvestigationStatus() != null ? 
            //     caseEntity.getInvestigationStatus().name() : 
            //     InvestigationStatus.PENDING.name())
            .investigationStatus(
                caseEntity.getInvestigationStatus() != null ?
                caseEntity.getInvestigationStatus() : 
                InvestigationStatus.PENDING
            )
            // Thana details
            .thanaId(caseEntity.getAssignedThana() != null ? caseEntity.getAssignedThana().getId() : null)
            .thanaName(caseEntity.getAssignedThana() != null ? caseEntity.getAssignedThana().getName() : null)
            .thanaLocation(caseEntity.getAssignedThana() != null && caseEntity.getAssignedThana().getLocation() != null ?
                caseEntity.getAssignedThana().getLocation().getDistrict() + ", " + 
                caseEntity.getAssignedThana().getLocation().getState() : null)
            // Court details
            .courtId(caseEntity.getAssignedCourt() != null ? caseEntity.getAssignedCourt().getId() : null)
            .courtName(caseEntity.getAssignedCourt() != null ? caseEntity.getAssignedCourt().getName() : null)
            // Other fields...
            .judgmentSummary(caseEntity.getJudgmentSummary())
            .victimName(caseEntity.getVictimName())
            .victimAddress(caseEntity.getVictimAddress())
            .victimPhone(caseEntity.getVictimPhone())
            .victimEmail(caseEntity.getVictimEmail())
            .accusedDetails(caseEntity.getAccusedDetails())
            .accusedName(caseEntity.getAccusedName())
            .accusedAddress(caseEntity.getAccusedAddress())
            .accusedPhone(caseEntity.getAccusedPhone())
            .accusedEmail(caseEntity.getAccusedEmail())
            .attachedDocuments(
                caseEntity.getDocuments() != null ?
                caseEntity.getDocuments().stream()
                    .map(doc -> DocumentResponseDTO.builder()
                        .fileName(doc.getFileName())
                        .fileType(doc.getFileType())
                        .filePath("/api/cases/" + caseEntity.getId() + "/documents/" + doc.getId())
                        .build())
                    .collect(Collectors.toList()) :
                Collections.emptyList())
            .build();
    }
    public List<CaseResponseDTO> getCasesByThanaAndStatus(Long thanaId, InvestigationStatus status) {
        List<Case> cases;
        if (status != null) {
            cases = caseRepository.findByAssignedThana_IdAndInvestigationStatus(thanaId, status);
        } else {
            cases = caseRepository.findByAssignedThana_Id(thanaId);
        }
        return cases.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Transactional
    public CaseResponseDTO assignCaseToThana(Long caseId, Long thanaId) {
        Case caseEntity = caseRepository.findById(caseId)
                .orElseThrow(() -> new NoSuchElementException("Case not found"));

        Thana thana = thanaRepository.findById(thanaId)
                .orElseThrow(() -> new NoSuchElementException("Thana not found"));

        caseEntity.setAssignedThana(thana);
        caseEntity.setInvestigationStatus(InvestigationStatus.UNDER_INVESTIGATION);
        caseRepository.save(caseEntity);

        return mapToDTO(caseEntity);
    }

    public List<CaseResponseDTO> getCasesByUser(User user) {
        List<Case> cases = caseRepository.findByFiledById(user.getId());
        return cases.stream().map(this::mapToDTO).collect(Collectors.toList());
    }
    
    public List<CaseResponseDTO> getCasesByCourtId(Court courtId) {
        List<Case> cases = caseRepository.findByAssignedCourt(courtId);
        return cases.stream().map(this::mapToDTO).collect(Collectors.toList());
    }
}