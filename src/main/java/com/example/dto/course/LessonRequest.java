package com.example.dto.course;

import com.example.entity.enums.LessonType;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LessonRequest {
    @NotBlank(message = "Title is required")
    private String title;
    private String content;
    private LessonType type = LessonType.VIDEO;
    private String videoUrl;
    private Integer durationMinutes;
    private Integer displayOrder;
    private boolean previewable = false;
}
