

package com.case_managment_system.entity;

import lombok.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;

@Entity
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Thana {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;         
    private String district;       // e.g. "Bhopal"
    private String state;          // e.g. "Madhya Pradesh"
    private String officerInCharge;
    private String phone;

    @OneToOne
    @JoinColumn(name = "location_for_thana_id")
    private LocationForThana location;

    // List of Chowkis under this Thana
    @OneToMany(mappedBy = "thana", fetch = FetchType.EAGER, cascade = CascadeType.ALL)
    @JsonManagedReference
    private List<Chowki> chowkis;

    // List of Officers assigned to this Thana
    @OneToMany(mappedBy = "thana", cascade = CascadeType.ALL)
    @JsonIgnore
    private List<Officer> officers;
    @OneToMany(mappedBy="assignedThana", cascade=CascadeType.ALL)
    @JsonIgnore
    private List<Case> cases;
}


