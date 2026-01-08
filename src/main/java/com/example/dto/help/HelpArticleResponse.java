package com.example.dto.help;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HelpArticleResponse {
    private Long id;
    private String title;
    private String slug;
    private String content;
    private String excerpt;
    private HelpCategoryResponse category;
    private String icon;
    private Integer displayOrder;
    private Boolean isPublished;
    private Boolean isFeatured;
    private Integer viewCount;
    private Integer helpfulCount;
    private Integer notHelpfulCount;
    private AuthorInfo author;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AuthorInfo {
        private UUID id;
        private String firstName;
        private String lastName;
        private String profileImageUrl;
    }
}
