


// package com.case_managment_system.entity;

// import java.time.LocalDate;
// import java.util.List;

// import jakarta.persistence.*;
// import lombok.*;
// import org.hibernate.annotations.ColumnTransformer;

// import com.fasterxml.jackson.annotation.JsonIgnore;

// @Entity
// @Getter
// @Setter
// @NoArgsConstructor
// @AllArgsConstructor
// @Builder
// @Table(name = "`case`")
// public class Case {

//     @Id
//     @GeneratedValue(strategy = GenerationType.IDENTITY)
//     private Long id;

//     private String title;

//     public enum CaseType {
//         CIVIL, CRIMINAL, DIVORCE, PROPERTY, CONSTITUTIONAL, OTHER,UNSPECIFIED
//     }

//     @Enumerated(EnumType.STRING)
//     private CaseType caseType;

//     @Lob
//     private String description;

//     @ManyToOne
//     private Location incidentLocation;

//     private LocalDate incidentDate;

//     @ManyToOne
//     private User filedBy;

//     private String victimName;
//     private String victimAddress;
//     private String victimPhone;
//     private String victimEmail;

//     private String accusedName;
//     private String accusedDetails;
//     private String accusedAddress;
//     private String accusedPhone;
//     private String accusedEmail;

//     public enum CaseStatus {
//         OPEN, IN_PROGRESS, RESOLVED, CLOSED, WITHDRAWN, ON_HOLD
//     }
//     @Column(name = "status")
// @ColumnTransformer(read = "UPPER(status)", write = "LOWER(?)")
// @Enumerated(EnumType.STRING)
//     private CaseStatus status;

//     private LocalDate filedDate;

//     @Lob
//     private String judgmentSummary;

//     @OneToMany(mappedBy = "relatedCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
//     private List<Document> documents;

//     @OneToMany(mappedBy = "relatedCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
//     private List<Hearing> hearings;

//     @ManyToOne
//     @JoinColumn(name = "court_id")
//     private Court assignedCourt;

//     @OneToMany(mappedBy = "aCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
//     @JsonIgnore
//     private List<Judgment> judgments;
//     public enum InvestigationStatus {
//         PENDING,       // Case filed but not yet assigned to Thana
//         UNDER_INVESTIGATION,  // Assigned to Thana for investigation
//         INVESTIGATION_COMPLETE, // Police completed investigation
//         SENT_TO_COURT  // Ready for judicial processing
//     }

//     @Enumerated(EnumType.STRING)
//     private InvestigationStatus investigationStatus;

//     @ManyToOne
//     @JoinColumn(name = "assigned_thana_id")
//     private Thana assignedThana;

//     // Convenience methods
//     public void addDocument(Document document) {
//         this.documents.add(document);
//         document.setRelatedCase(this);
//     }

//     public void addHearing(Hearing hearing) {
//         this.hearings.add(hearing);
//         hearing.setRelatedCase(this);
//     }
// }



package com.case_managment_system.entity;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.ColumnTransformer;
import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Table(name = "`case`")
public class Case {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;

    public enum CaseType {
        CIVIL, CRIMINAL, DIVORCE, PROPERTY, CONSTITUTIONAL, OTHER, UNSPECIFIED
    }

    @Enumerated(EnumType.STRING)
    private CaseType caseType;

    @Lob
    private String description;

    @ManyToOne
    private Location incidentLocation;

    private LocalDate incidentDate;

    @ManyToOne
    private User filedBy;

    private String victimName;
    private String victimAddress;
    private String victimPhone;
    private String victimEmail;

    private String accusedName;
    private String accusedDetails;
    private String accusedAddress;
    private String accusedPhone;
    private String accusedEmail;

    public enum CaseStatus {
        OPEN, IN_PROGRESS, RESOLVED, CLOSED, WITHDRAWN, ON_HOLD, CHARGESHEET_FILED
    }

    @Column(name = "status")
    @ColumnTransformer(read = "UPPER(status)", write = "LOWER(?)")
    @Enumerated(EnumType.STRING)
    private CaseStatus status = CaseStatus.OPEN;

    private LocalDate filedDate;

    @Lob
    private String judgmentSummary;

    @OneToMany(mappedBy = "relatedCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<Document> documents;

    @OneToMany(mappedBy = "relatedCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<Hearing> hearings;

    @ManyToOne
    @JoinColumn(name = "court_id")
    private Court assignedCourt;

    @OneToMany(mappedBy = "aCase", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    @JsonIgnore
    private List<Judgment> judgments;

    public enum InvestigationStatus {
        PENDING, UNDER_INVESTIGATION, INVESTIGATION_COMPLETE, SENT_TO_COURT
    }

    @Enumerated(EnumType.STRING)
    private InvestigationStatus investigationStatus = InvestigationStatus.PENDING;

    @ManyToOne
    @JoinColumn(name = "assigned_thana_id")
    private Thana assignedThana;

    // Convenience methods
    public void addDocument(Document document) {
        if (this.documents == null) {
            this.documents = new ArrayList<>();
        }
        this.documents.add(document);
        document.setRelatedCase(this);
    }

    public void addHearing(Hearing hearing) {
        if (this.hearings == null) {
            this.hearings = new ArrayList<>();
        }
        this.hearings.add(hearing);
        hearing.setRelatedCase(this);
    }
}