package com.case_managment_system.entity;

import java.util.List;

import org.springframework.security.core.authority.SimpleGrantedAuthority;

public enum Role {
    ROLE_USER,
    ROLE_ADMIN,
    ROLE_OFFICER,
    ROLE_JUDGE,
    ROLE_AUDITOR,
    ROLE_CLERK;


     public List<SimpleGrantedAuthority> getAuthorities() {
        return List.of(new SimpleGrantedAuthority(this.name()));
    }
}
