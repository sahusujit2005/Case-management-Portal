package com.case_managment_system.dto;

import com.case_managment_system.entity.Court.CourtType;

import lombok.Builder;
import lombok.Data;
@Data
@Builder
public class CourtDTO {
    private Long id;
    private String name;
    private CourtType type;
    private String state;
    private double latitude;
    private double longitude;
   
}
    // public CourtDTO() {}

//     public CourtDTO(Long id, String name, CourtType type, String state, double latitude, double longitude) {
//         this.id = id;
//         this.name = name;
//         this.type = type;
//         this.state = state;
//         this.latitude = latitude;
//         this.longitude = longitude;
//     }

//     // getters & setters

//     public Long getId() { return id; }
//     public void setId(Long id) { this.id = id; }

//     public String getName() { return name; }
//     public void setName(String name) { this.name = name; }

//     public CourtType getType() { return type; }
//     public void setType(CourtType type) { this.type = type; }

//     public String getState() { return state; }
//     public void setState(String state) { this.state = state; }

//     public double getLatitude() { return latitude; }
//     public void setLatitude(double latitude) { this.latitude = latitude; }

//     public double getLongitude() { return longitude; }
//     public void setLongitude(double longitude) { this.longitude = longitude; }
// }
