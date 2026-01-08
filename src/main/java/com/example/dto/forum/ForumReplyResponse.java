package com.example.dto.forum;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ForumReplyResponse {
    private Long id;
    private String content;
    private AuthorInfo author;
    private Long parentReplyId;
    private Boolean isSolution;
    private Integer likeCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ForumReplyResponse> replies;
    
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
