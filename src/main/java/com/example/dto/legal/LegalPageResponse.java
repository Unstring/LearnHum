package com.example.dto.legal;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LegalPageResponse {
    private Long id;
    private String pageType;
    private String title;
    private String slug;
    private String content;
    private String version;
    private LocalDateTime effectiveDate;
    private LocalDateTime lastReviewedDate;
    private String metaTitle;
    private String metaDescription;
    private LocalDateTime updatedAt;
}
