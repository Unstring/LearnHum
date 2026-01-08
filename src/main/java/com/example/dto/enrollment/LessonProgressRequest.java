package com.example.dto.enrollment;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.UUID;

@Data
public class LessonProgressRequest {
    @NotNull(message = "Lesson ID is required")
    private UUID lessonId;
    
    private boolean completed = false;
    private Integer watchedSeconds;
}
