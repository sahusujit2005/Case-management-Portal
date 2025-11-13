// src/main/java/com/case_managment_system/security/CompositeUserDetailsService.java
package com.case_managment_system.security;

import com.case_managment_system.repository.JudgeRepository;
import com.case_managment_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Primary;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

@Service
@Primary
@RequiredArgsConstructor
public class CompositeUserDetailsService implements UserDetailsService {
    private final UserRepository  userRepo;
    private final JudgeRepository judgeRepo;

    @Override
    public UserDetails loadUserByUsername(String email) {
        return userRepo.findByEmail(email)
            .map(u -> new org.springframework.security.core.userdetails.User(
                    u.getEmail(), u.getPassword(), u.getRole().getAuthorities()))
        .or(() -> judgeRepo.findByEmail(email)
            .map(j -> new org.springframework.security.core.userdetails.User(
                    j.getEmail(), j.getPassword(), j.getRole().getAuthorities())))
        .orElseThrow(() -> new UsernameNotFoundException("No user or judge: " + email));
    }
}
