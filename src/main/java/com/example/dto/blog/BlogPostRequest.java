package com.example.dto.blog;

import com.example.entity.enums.BlogStatus;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.util.Set;

@Data
public class BlogPostRequest {
    @NotBlank(message = "Title is required")
    @Size(max = 200, message = "Title must not exceed 200 characters")
    private String title;

    @Size(max = 500, message = "Excerpt must not exceed 500 characters")
    private String excerpt;

    @NotBlank(message = "Content is required")
    private String content;

    private String featuredImageUrl;

    private BlogStatus status;

    private Set<String> tags;

    private Boolean isFeatured;

    private String metaTitle;

    private String metaDescription;

    private Integer readingTimeMinutes;
}
