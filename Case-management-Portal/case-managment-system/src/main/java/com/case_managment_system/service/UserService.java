


package com.case_managment_system.service;

import com.case_managment_system.dto.OfficerRegistrationDTO;
import com.case_managment_system.dto.RegisterRequest;
import com.case_managment_system.dto.UserInfoDTO;
import com.case_managment_system.entity.Chowki;
import com.case_managment_system.entity.Officer;
import com.case_managment_system.entity.Role;
import com.case_managment_system.entity.Thana;
import com.case_managment_system.entity.User;
import com.case_managment_system.entity.Officer.OfficerRank;
import com.case_managment_system.repository.ChowkiRepository;
import com.case_managment_system.repository.OfficerRepository;
import com.case_managment_system.repository.ThanaRepository;
import com.case_managment_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserService implements UserDetailsService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private final OfficerRepository officerRepository;
private final ThanaRepository thanaRepository;
private final ChowkiRepository chowkiRepository;


    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmail(email)
                .map(user -> new org.springframework.security.core.userdetails.User(
                        user.getEmail(),
                        user.getPassword(),
                        user.getRole().getAuthorities() // Role's authorities
                ))
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
    }

    

    public User registerAdmin(RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User already exists!");
        }

        String encodedPassword = passwordEncoder.encode(request.getPassword());

        User admin = new User(request.getName(), request.getEmail(), encodedPassword, Role.ROLE_ADMIN);

        return userRepository.save(admin);
    }

    public User registerUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    // Get all users
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    // Get user by email
    public User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

public Officer registerOfficer(OfficerRegistrationDTO request) {
    // Validate input
    if (request.getEmail() == null || request.getEmail().isEmpty()) {
        throw new IllegalArgumentException("Email cannot be null or empty");
    }
    if (request.getPassword() == null || request.getPassword().isEmpty()) {
        throw new IllegalArgumentException("Password cannot be null or empty");
    }

    // Check if user exists
    if (userRepository.findByEmail(request.getEmail()).isPresent()) {
        throw new RuntimeException("User already exists!");
    }

    // Create and save User
    User officerUser = new User(
            request.getName(),
            request.getEmail(),
            passwordEncoder.encode(request.getPassword()),
            Role.ROLE_OFFICER
    );
    User savedUser = userRepository.save(officerUser);

    // Fetch Thana
    Thana thana = thanaRepository.findById(request.getThanaId())
            .orElseThrow(() -> new RuntimeException("Thana not found with id: " + request.getThanaId()));

    // Fetch Chowki if provided
    Chowki chowki = null;
    if (request.getChowkiId() != null) {
        chowki = chowkiRepository.findById(request.getChowkiId())
                .orElseThrow(() -> new RuntimeException("Chowki not found with id: " + request.getChowkiId()));
    }

    // Create and save Officer
    Officer officer = new Officer();
    officer.setUser(savedUser);
    officer.setRank(OfficerRank.valueOf(request.getRank()));
    officer.setThana(thana);
    officer.setChowki(chowki);

    return officerRepository.save(officer);
}

public Officer getOfficerByUserId(Long userId) {
    return officerRepository.findByUserId(userId)
            .orElseThrow(() -> new RuntimeException("Officer not found for user id: " + userId));
}


public List<UserInfoDTO> getAllUsersWithInfo() {
    List<User> users = userRepository.findAll();

    return users.stream().map(user -> {
        UserInfoDTO dto = new UserInfoDTO();
        dto.setUserId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setRole(user.getRole().name());

        if (user.getRole() == Role.ROLE_OFFICER) {
            officerRepository.findByUserId(user.getId()).ifPresent(officer -> {
                dto.setRank(officer.getRank().name());
                dto.setThana(officer.getThana() != null ? officer.getThana().getName() : null);
                dto.setChowki(officer.getChowki() != null ? officer.getChowki().getName() : null);
            });
        }

        return dto;
    }).toList();
}
public User updateUser(Long userId, RegisterRequest request) {
    User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

    user.setName(request.getName());
    user.setEmail(request.getEmail());

    if (request.getPassword() != null && !request.getPassword().isEmpty()) {
        user.setPassword(passwordEncoder.encode(request.getPassword()));
    }

    return userRepository.save(user);
}
public void deleteUser(Long userId) {
    User user = userRepository.findById(userId)
            .orElseThrow(() -> new RuntimeException("User not found with id: " + userId));

    // If officer, delete officer record first
    if (user.getRole() == Role.ROLE_OFFICER) {
        officerRepository.findByUserId(userId)
                .ifPresent(officerRepository::delete);
    }

    userRepository.delete(user);
}

public long countAllUsers() {
    return userRepository.count();
}


}





