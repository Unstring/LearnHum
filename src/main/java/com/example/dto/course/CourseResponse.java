package com.example.dto.course;

import com.example.entity.enums.CourseLevel;
import com.example.entity.enums.CourseStatus;
import com.example.entity.enums.PricingType;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
public class CourseResponse {
    private UUID id;
    private String title;
    private String slug;
    private String shortDescription;
    private String description;
    private String thumbnailUrl;
    private String previewVideoUrl;
    private CourseLevel level;
    private CourseStatus status;
    private PricingType pricingType;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private String language;
    private Integer durationMinutes;
    private boolean featured;
    private Double averageRating;
    private Integer totalRatings;
    private Integer totalEnrollments;
    private InstructorDto instructor;
    private CategoryDto category;
    private Set<String> tags;
    private List<String> requirements;
    private List<String> objectives;
    private List<SectionDto> sections;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    public static class InstructorDto {
        private UUID id;
        private String firstName;
        private String lastName;
        private String profileImageUrl;
        private String bio;
    }

    @Data
    @Builder
    public static class CategoryDto {
        private UUID id;
        private String name;
        private String slug;
    }

    @Data
    @Builder
    public static class SectionDto {
        private UUID id;
        private String title;
        private String description;
        private int displayOrder;
        private List<LessonDto> lessons;
    }

    @Data
    @Builder
    public static class LessonDto {
        private UUID id;
        private String title;
        private String type;
        private Integer durationMinutes;
        private int displayOrder;
        private boolean previewable;
    }
}
