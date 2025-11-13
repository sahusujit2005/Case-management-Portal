
// package com.case_managment_system.service;

// import com.case_managment_system.entity.Case;
// import com.case_managment_system.entity.Hearing;
// import com.case_managment_system.repository.CaseRepository;
// import com.case_managment_system.repository.HearingRepository;
// import lombok.RequiredArgsConstructor;
// import org.springframework.stereotype.Service;

// import java.time.LocalDateTime;
// import java.util.List;

// @Service
// @RequiredArgsConstructor
// public class HearingService {

//     private final HearingRepository hearingRepository;
//     private final CaseRepository caseRepository;

//     public Hearing scheduleHearing(Long caseId, LocalDateTime dateTime, 
//                                   String location, Hearing.HearingType type) {
//         Case caseEntity = caseRepository.findById(caseId)
//                 .orElseThrow(() -> new RuntimeException("Case not found"));
        
//         Hearing hearing = Hearing.builder()
//                 .hearingDate(dateTime)
//                 .location(location)
//                 .hearingType(type)
//                 .relatedCase(caseEntity)
//                 .build();
        
//         return hearingRepository.save(hearing);
//     }

//     public List<Hearing> getCaseHearings(Long caseId) {
//         return hearingRepository.findByRelatedCaseIdOrderByHearingDateDesc(caseId);
//     }

//     public Hearing updateHearing(Long hearingId, LocalDateTime newDateTime, 
//                                 String newLocation) {
//         Hearing hearing = hearingRepository.findById(hearingId)
//                 .orElseThrow(() -> new RuntimeException("Hearing not found"));
        
//         hearing.setHearingDate(newDateTime);
//         hearing.setLocation(newLocation);
//         return hearingRepository.save(hearing);
//     }

//     public void cancelHearing(Long hearingId) {
//         hearingRepository.deleteById(hearingId);
//     }
// }

package com.case_managment_system.service;

import com.case_managment_system.dto.HearingDTO;
import com.case_managment_system.dto.HearingRequestDTO;
import com.case_managment_system.entity.Case;
import com.case_managment_system.entity.Hearing;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.CaseRepository;
import com.case_managment_system.repository.HearingRepository;
import com.case_managment_system.repository.UserRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HearingService {

    private final HearingRepository hearingRepository;
    private final CaseRepository caseRepository;
    private final UserRepository userRepository; 

    public HearingDTO scheduleHearing(HearingRequestDTO request) {
        Case caseEntity = caseRepository.findById(request.getCaseId())
                .orElseThrow(() -> new RuntimeException("Case not found with ID: " + request.getCaseId()));

        Hearing hearing = Hearing.builder()
                .hearingDate(request.getHearingDate())
                .location(request.getLocation())
                .hearingType(request.getHearingType())
                .relatedCase(caseEntity)
                .build();

        return toDTO(hearingRepository.save(hearing));
    }

    public List<HearingDTO> getCaseHearings(Long caseId) {
        return hearingRepository.findByRelatedCaseIdOrderByHearingDateDesc(caseId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public HearingDTO updateHearing(Long hearingId, HearingRequestDTO request) {
        Hearing hearing = hearingRepository.findById(hearingId)
                .orElseThrow(() -> new RuntimeException("Hearing not found with ID: " + hearingId));

        hearing.setHearingDate(request.getHearingDate());
        hearing.setLocation(request.getLocation());
        hearing.setHearingType(request.getHearingType());

        return toDTO(hearingRepository.save(hearing));
    }

    public void cancelHearing(Long hearingId) {
        if (!hearingRepository.existsById(hearingId)) {
            throw new RuntimeException("Hearing not found with ID: " + hearingId);
        }
        hearingRepository.deleteById(hearingId);
    }

    // --- Mapping Method ---
    private HearingDTO toDTO(Hearing hearing) {
        HearingDTO dto = new HearingDTO();
        dto.setId(hearing.getId());
        dto.setHearingDate(hearing.getHearingDate());
        dto.setLocation(hearing.getLocation());
        dto.setHearingType(hearing.getHearingType());
        dto.setCaseId(hearing.getRelatedCase().getId());
        return dto;
    }

    public Hearing updateHearing(Long hearingId, LocalDateTime newDateTime, String newLocation) {
        Hearing hearing = hearingRepository.findById(hearingId)
                .orElseThrow(() -> new RuntimeException("Hearing not found"));

        hearing.setHearingDate(newDateTime);
        hearing.setLocation(newLocation);
        return hearingRepository.save(hearing);
    }

    public Hearing getHearingById(Long hearingId) {
        return hearingRepository.findById(hearingId)
                .orElseThrow(() -> new RuntimeException("Hearing not found with ID: " + hearingId));
    }
    public List<HearingDTO> getHearingsForUser(User user) {
        List<Case> cases = caseRepository.findByFiledBy(user); 
        return cases.stream()
                .flatMap(c -> hearingRepository.findByRelatedCaseIdOrderByHearingDateDesc(c.getId()).stream())
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
    
}
