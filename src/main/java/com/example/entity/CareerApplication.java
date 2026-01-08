package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;
import java.util.Map;

@Entity
@Table(name = "career_applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CareerApplication {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String fullName;

    @Column(nullable = false, length = 100)
    private String email;

    @Column(length = 20)
    private String phone;

    @Column(nullable = false, length = 100)
    private String location;

    @Column(nullable = false, length = 200)
    private String linkedinUrl;

    @Column(length = 200)
    private String portfolioUrl;

    @Column(length = 200)
    private String githubUrl;

    @Column(length = 200)
    private String resumeUrl;

    // Store custom profile URLs as JSON
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "json")
    private Map<String, String> customUrls;

    @Column(nullable = false)
    private Integer yearsOfExperience;

    @Column(nullable = false, length = 100)
    private String currentRole;

    @Column(length = 100)
    private String currentCompany;

    @Column(columnDefinition = "TEXT")
    private String skills;

    @Column(columnDefinition = "TEXT")
    private String coverLetter;

    @Column(length = 50)
    private String status = "PENDING"; // PENDING, REVIEWING, SHORTLISTED, REJECTED, HIRED

    @Column(columnDefinition = "TEXT")
    private String notes; // Internal notes by HR

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @Column(name = "deleted_at")
    private LocalDateTime deletedAt;
}
