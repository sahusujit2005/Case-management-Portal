package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Hearing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String location;
    private LocalDateTime hearingDate;

    @ManyToOne
    @JoinColumn(name = "case_id")
    private Case relatedCase;

    @Enumerated(EnumType.STRING)
    private HearingType hearingType;

    public enum HearingType {
        PHYSICAL,
        VIDEO_CONFERENCE
    }
}
