package com.example.dto.job;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class JobPostingResponse {
    private Long id;
    private String title;
    private String slug;
    private String department;
    private String location;
    private String type;
    private String level;
    private String description;
    private String responsibilities;
    private String requirements;
    private String niceToHave;
    private String benefits;
    private String salaryRange;
    private Boolean isActive;
    private Boolean isFeatured;
    private Integer applicationCount;
    private LocalDateTime postedAt;
    private LocalDateTime closingAt;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
