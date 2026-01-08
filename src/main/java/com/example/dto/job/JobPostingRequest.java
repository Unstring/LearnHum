package com.example.dto.job;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobPostingRequest {
    
    @NotBlank(message = "Title is required")
    private String title;
    
    @NotBlank(message = "Department is required")
    private String department;
    
    @NotBlank(message = "Location is required")
    private String location;
    
    @NotBlank(message = "Type is required")
    private String type;
    
    @NotBlank(message = "Level is required")
    private String level;
    
    @NotBlank(message = "Description is required")
    private String description;
    
    private String responsibilities;
    
    private String requirements;
    
    private String niceToHave;
    
    private String benefits;
    
    private String salaryRange;
    
    private Boolean isActive;
    
    private Boolean isFeatured;
    
    private LocalDateTime closingAt;
}
