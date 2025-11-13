package com.case_managment_system.entity;


import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToOne;
import lombok.*;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LocationForThana {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String village;
    private String city;
    private String district;
    private String state;
    private String pincode;
    private String fullAddress;
    private String landmark;
    private Double latitude;
    private Double longitude;

    @OneToOne
    @JoinColumn(name = "thana_id")
    private Thana thana;
}

