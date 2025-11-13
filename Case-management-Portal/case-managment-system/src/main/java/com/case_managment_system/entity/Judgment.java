package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;


@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Judgment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String decision;
     private LocalDateTime judgmentDate; 

    // @OneToOne
    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "a_case_id") 
    private Case aCase;

    @ManyToOne
    private User judge;
}
