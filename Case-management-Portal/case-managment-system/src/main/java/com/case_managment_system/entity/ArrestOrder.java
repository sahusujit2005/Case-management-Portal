package com.case_managment_system.entity;


import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ArrestOrder {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne @JoinColumn(name = "case_id")
    @JsonIgnore
    private Case aCase;

    @ManyToOne @JoinColumn(name = "judge_id")
    private Judge issuedBy;      

    @ManyToOne @JoinColumn(name = "thana_id")
    private Thana sentTo;

    private String reason;
    private LocalDateTime issuedAt;

    public enum Status { PENDING, EXECUTED, CANCELLED }
    @Enumerated(EnumType.STRING)
    private Status status;
}

