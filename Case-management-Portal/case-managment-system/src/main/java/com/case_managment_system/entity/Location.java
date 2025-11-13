// package com.case_managment_system.entity;

// import jakarta.persistence.Column;
// import jakarta.persistence.Entity;
// import jakarta.persistence.GeneratedValue;
// import jakarta.persistence.GenerationType;
// import jakarta.persistence.Id;
// import lombok.Builder;
// import lombok.Data;

// @Entity
// @Data
// public class Location {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;
//     private String state;           
//     private String district;        
//     private String panchayat;       
//     private String village;         
// @Column(nullable = false)
//     private Double latitude;  
//     @Column(nullable = false)      
//     private Double longitude; 
//     public Location() {
//     }     

    
// }


package com.case_managment_system.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Location {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String state;
    private String district;
    private String panchayat;
    private String village;
    private Double latitude;
    private Double longitude;

    // Default constructor
    public Location() {
    }

    // Constructor with parameters
    public Location(String state, String district, String panchayat, String village, Double latitude, Double longitude) {
        this.state = state;
        this.district = district;
        this.panchayat = panchayat;
        this.village = village;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    // Getter and Setter methods
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getPanchayat() {
        return panchayat;
    }

    public void setPanchayat(String panchayat) {
        this.panchayat = panchayat;
    }

    public String getVillage() {
        return village;
    }

    public void setVillage(String village) {
        this.village = village;
    }

    public Double getLatitude() {
        return latitude;
    }

    public void setLatitude(Double latitude) {
        this.latitude = latitude;
    }

    public Double getLongitude() {
        return longitude;
    }

    public void setLongitude(Double longitude) {
        this.longitude = longitude;
    }

    @Override
    public String toString() {
        return "Location{" +
                "id=" + id +
                ", state='" + state + '\'' +
                ", district='" + district + '\'' +
                ", panchayat='" + panchayat + '\'' +
                ", village='" + village + '\'' +
                ", latitude=" + latitude +
                ", longitude=" + longitude +
                '}';
    }
}
