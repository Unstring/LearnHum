package com.example.dto.course;

import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.EqualsAndHashCode;

import java.util.UUID;

@Data
@EqualsAndHashCode(callSuper = true)
public class CourseUpdateRequest extends CourseRequest {
    @NotNull(message = "Course ID is required for update")
    private UUID id;
}
