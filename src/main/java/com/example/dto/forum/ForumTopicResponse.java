package com.example.dto.forum;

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
public class ForumTopicResponse {
    private Long id;
    private String title;
    private String slug;
    private String content;
    private ForumCategoryResponse category;
    private AuthorInfo author;
    private Boolean isPinned;
    private Boolean isLocked;
    private Boolean isSolved;
    private Integer viewCount;
    private Integer replyCount;
    private LocalDateTime lastReplyAt;
    private AuthorInfo lastReplyBy;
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
