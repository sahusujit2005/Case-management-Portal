package com.case_managment_system.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "judge")
public class Judge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    @Column(unique = true)
    private String email;

    private String password;

    @Enumerated(EnumType.STRING)
    private Role role;  // Role can be ROLE_JUDGE

    @ManyToOne
    @JoinColumn(name = "court_id")
    private Court court;  // The court associated with the judge

    @ManyToOne
    @JoinColumn(name = "district_id")
    private District district;  // The district associated with the judge


    // No-argument constructor (required by JPA)
    public Judge() {}

    // Constructor for creating a Judge with all fields
    public Judge(String name, String email, String password, Role role, Court court, District district) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.court = court;
        this.district = district;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Court getCourt() {
        return court;
    }

    public void setCourt(Court court) {
        this.court = court;
    }

    public District getDistrict() {
        return district;
    }

    public void setDistrict(District district) {
        this.district = district;
    }

   
}
