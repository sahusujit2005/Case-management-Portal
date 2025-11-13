
package com.case_managment_system.entity;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Court {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;        

    @Enumerated(EnumType.STRING)
    private CourtType type;         

    private String state;      

    private double latitude;

    private double longitude;

    public enum CourtType {
        DISTRICT,
        HIGH,
        SUPREME
    }
}
