package com.example.dto.blog;

import com.example.entity.enums.BlogStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Set;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BlogPostResponse {
    private Long id;
    private String title;
    private String slug;
    private String excerpt;
    private String content;
    private String featuredImageUrl;
    private AuthorInfo author;
    private BlogStatus status;
    private LocalDateTime publishedAt;
    private Integer viewCount;
    private Integer readingTimeMinutes;
    private Set<String> tags;
    private String metaTitle;
    private String metaDescription;
    private Boolean isFeatured;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class AuthorInfo {
        private String id;
        private String firstName;
        private String lastName;
        private String profileImageUrl;
    }
}
