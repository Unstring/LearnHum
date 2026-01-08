package com.example.dto.career;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Map;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CareerApplicationRequest {
    
    @NotBlank(message = "Full name is required")
    private String fullName;
    
    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;
    
    private String phone;
    
    @NotBlank(message = "Location is required")
    private String location;
    
    @NotBlank(message = "LinkedIn URL is required")
    private String linkedinUrl;
    
    private String portfolioUrl;
    
    private String githubUrl;
    
    private String resumeUrl;
    
    private Map<String, String> customUrls;
    
    @NotNull(message = "Years of experience is required")
    @Min(value = 0, message = "Years of experience must be 0 or greater")
    private Integer yearsOfExperience;
    
    @NotBlank(message = "Current role is required")
    private String currentRole;
    
    private String currentCompany;
    
    private String skills;
    
    private String coverLetter;
}
