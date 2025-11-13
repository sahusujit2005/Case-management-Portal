package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appeal {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String reason;

    private LocalDateTime appealDate;

    @ManyToOne
    private User applicant;

    @OneToOne
    private Judgment judgment;

    // Add this relationship with Case
    @ManyToOne
    @JoinColumn(name = "case_id")  // Optional: you can specify the column name if needed
    private Case aCase;  // This will reference the Case entity
}
