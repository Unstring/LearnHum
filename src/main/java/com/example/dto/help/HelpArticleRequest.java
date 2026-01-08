package com.example.dto.help;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HelpArticleRequest {
    
    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;
    
    @NotBlank(message = "Content is required")
    private String content;
    
    private String excerpt;
    
    @NotNull(message = "Category ID is required")
    private Long categoryId;
    
    private String icon;
    
    private Integer displayOrder;
    
    private Boolean isPublished;
    
    private Boolean isFeatured;
}
