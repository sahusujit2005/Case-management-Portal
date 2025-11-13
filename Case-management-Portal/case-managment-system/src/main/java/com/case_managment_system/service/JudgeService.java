

package com.case_managment_system.service;

import com.case_managment_system.dto.AuthRequest;
import com.case_managment_system.dto.AuthResponse;
import com.case_managment_system.dto.RegisterJudgeRequest;
import com.case_managment_system.entity.Court;
import com.case_managment_system.entity.District;
import com.case_managment_system.entity.Judge;
import com.case_managment_system.entity.Role;
import com.case_managment_system.repository.CourtRepository;
import com.case_managment_system.repository.DistrictRepository;
import com.case_managment_system.repository.JudgeRepository;
import com.case_managment_system.security.JwtService;

import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class JudgeService {

    private final JudgeRepository judgeRepo;
    private final CourtRepository courtRepo;
    private final DistrictRepository districtRepo;
    private final AuthenticationManager authManager;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final JudgeRepository judgeRepository;

    public Judge registerJudge(RegisterJudgeRequest req) {
        Court court = courtRepo.findById(req.getCourtId())
                .orElseThrow(() -> new RuntimeException("Court not found"));

        District district = districtRepo.findById(req.getDistrictId())
                .orElseThrow(() -> new RuntimeException("District not found"));

        String encodedPassword = passwordEncoder.encode(req.getPassword());

        Judge judge = new Judge(
                req.getName(),
                req.getEmail(),
                encodedPassword,
                Role.ROLE_JUDGE,
                court,
                district

        );

        return judgeRepo.save(judge);
    }

    public AuthResponse authenticateJudge(AuthRequest authReq) {
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        authReq.getEmail(), authReq.getPassword()));

        Judge judge = judgeRepo.findByEmail(authReq.getEmail())
                .orElseThrow(() -> new RuntimeException("Judge not found"));

        UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                judge.getEmail(),
                judge.getPassword(),
                judge.getRole().getAuthorities());

        String token = jwtService.generateToken(userDetails);

        return new AuthResponse(token, judge.getId(), judge.getRole());
    }

    public boolean existsByEmail(String email) {
        return judgeRepo.existsByEmail(email);
    }

    public Long getCourtIdByJudgeId(Long judgeId) {
        Judge judge = judgeRepository.findById(judgeId)
            .orElseThrow(() -> new RuntimeException("Judge not found"));
        return judge.getCourt().getId();
    }
    public Judge findById(Long id) {
        return judgeRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Judge not found with id: " + id));
    }
    public long getJudgeCount() {
        return judgeRepo.count();
    }
    
}
