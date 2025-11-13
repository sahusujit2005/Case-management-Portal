
package com.case_managment_system.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FIR {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String firNumber;
    private String description;
    private LocalDate dateFiled;

    @ManyToOne
    private User filedBy;

    @ManyToOne
    private Case aCase;  // Field name: aCase (lowercase 'a')
}
