
package com.case_managment_system.controller;

import com.case_managment_system.dto.AuthRequest;
import com.case_managment_system.dto.AuthResponse;
import com.case_managment_system.dto.CountsResponse;
import com.case_managment_system.dto.OfficerRegistrationDTO;
import com.case_managment_system.dto.RegisterRequest;
import com.case_managment_system.dto.RegisterResponse;
import com.case_managment_system.dto.UserInfoDTO;
import com.case_managment_system.entity.Officer;
import com.case_managment_system.entity.User;
import com.case_managment_system.repository.UserRepository;
import com.case_managment_system.security.JwtService;
import com.case_managment_system.service.JudgeService;
import com.case_managment_system.service.UserService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/api")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;
    private final UserRepository userRepository;
    private final JudgeService judgeService;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(@RequestBody RegisterRequest request) {
        if (request.getName().isEmpty() || request.getEmail().isEmpty() || request.getPassword().isEmpty()) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new RegisterResponse("Name, email, and password must not be empty"));
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(new RegisterResponse("Email already in use"));
        }

        String encodedPassword = passwordEncoder.encode(request.getPassword());

        User user = new User(request.getName(), request.getEmail(), encodedPassword, request.getRole());
        user = userRepository.save(user);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new RegisterResponse("User registered with ID " + user.getId()));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        try {
            boolean isJudge = judgeService.existsByEmail(request.getEmail());

            AuthResponse authResponse;

            if (isJudge) {
                authResponse = judgeService.authenticateJudge(request);
            } else {
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()));

                UserDetails userDetails = userService.loadUserByUsername(request.getEmail());

                String token = jwtService.generateToken(userDetails);

                User user = userRepository.findByEmail(request.getEmail())
                        .orElseThrow(() -> new RuntimeException("User not found"));

                authResponse = new AuthResponse(token, user.getId(), user.getRole());
            }

            return ResponseEntity.ok(authResponse);

        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(new AuthResponse("Invalid email or password", null, null));
        }
    }

    @GetMapping("/users")
    // @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PostMapping("/register/admin")
    public ResponseEntity<String> registerAdmin(@RequestBody RegisterRequest request) {
        userService.registerAdmin(request);
        return ResponseEntity.status(HttpStatus.CREATED).body("Admin registered successfully!");
    }

//     @PostMapping("/register-officer")
// public Officer registerOfficer(@RequestBody OfficerRegistrationDTO request) {
//     return userService.registerOfficer(request);
// }

@PostMapping("/register-officer")
public ResponseEntity<?> registerOfficer(@Valid @RequestBody OfficerRegistrationDTO request, BindingResult result) {
    if (result.hasErrors()) {
        return ResponseEntity.badRequest().body(result.getAllErrors());
    }
    
    try {
        Officer officer = userService.registerOfficer(request);
        return ResponseEntity.ok(officer);
    } catch (RuntimeException e) {
        return ResponseEntity.badRequest().body(e.getMessage());
    }
}

@GetMapping
    public ResponseEntity<List<UserInfoDTO>> getAllUsersWithInfo() {
        return ResponseEntity.ok(userService.getAllUsersWithInfo());
    }
    @GetMapping("/by-email")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<User> getUserByEmail(@RequestParam String email) {
        return ResponseEntity.ok(userService.getUserByEmail(email));
    }


    // Update user
    @PutMapping("/{userId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<User> updateUser(@PathVariable Long userId, @RequestBody RegisterRequest request) {
        return ResponseEntity.ok(userService.updateUser(userId, request));
    }

    @DeleteMapping("/{userId}")
    @PreAuthorize("hasRole('ROLE_ADMIN')")
    public ResponseEntity<String> deleteUser(@PathVariable Long userId) {
        userService.deleteUser(userId);
        return ResponseEntity.ok("User deleted successfully");
    }

    @GetMapping("/count")
    // @PreAuthorize("hasRole('ROLE_ADMIN')")
public ResponseEntity<Long> countAllUsers() {
    return ResponseEntity.ok(userService.countAllUsers());
}


    
}
