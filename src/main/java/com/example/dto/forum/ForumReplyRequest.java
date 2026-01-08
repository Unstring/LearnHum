package com.example.dto.forum;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ForumReplyRequest {
    
    @NotBlank(message = "Content is required")
    private String content;
    
    private Long parentReplyId;
}
