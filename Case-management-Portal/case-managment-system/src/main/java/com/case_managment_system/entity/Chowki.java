package com.case_managment_system.entity;

import lombok.*;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Chowki {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;       // e.g. "Anand Nagar Chowki"
    private String village;    // served village name
    private String district;
    private String state;
    private String phone;
    private String officerInCharge;

    @ManyToOne
    @JoinColumn(name = "thana_id")
    @JsonBackReference
    private Thana thana;

    @OneToMany(mappedBy = "chowki", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Officer> officers;
}
