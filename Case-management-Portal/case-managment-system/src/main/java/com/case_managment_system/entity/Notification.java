package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;
    @Column(name = "is_read") // ✅ New name that avoids the keyword
    private boolean isRead;
    private LocalDateTime timestamp;

    @ManyToOne
    private User recipient;
}
