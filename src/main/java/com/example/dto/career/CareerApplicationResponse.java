package com.example.dto.career;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CareerApplicationResponse {
    private Long id;
    private String fullName;
    private String email;
    private String phone;
    private String location;
    private String linkedinUrl;
    private String portfolioUrl;
    private String githubUrl;
    private String resumeUrl;
    private Map<String, String> customUrls;
    private Integer yearsOfExperience;
    private String currentRole;
    private String currentCompany;
    private String skills;
    private String coverLetter;
    private String status;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
