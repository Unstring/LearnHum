package com.example.dto.course;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class SectionRequest {
    @NotBlank(message = "Title is required")
    private String title;
    private String description;
    private Integer displayOrder;
}
