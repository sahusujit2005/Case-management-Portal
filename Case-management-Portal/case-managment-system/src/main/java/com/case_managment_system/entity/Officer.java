
package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Officer {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
@JoinColumn(name = "user_id", nullable = false)
private User user;

    @Enumerated(EnumType.STRING)
@Column(name = "officer_rank") // safer name
private OfficerRank rank;


    @ManyToOne
    @JoinColumn(name = "thana_id")
    private Thana thana;

    @ManyToOne
    @JoinColumn(name = "chowki_id")
    private Chowki chowki;

    public enum OfficerRank {
        INSPECTOR,
        SUB_INSPECTOR,
        HEAD_CONSTABLE,
        CONSTABLE,
        ASSISTANT_INSPECTOR
    }
}
