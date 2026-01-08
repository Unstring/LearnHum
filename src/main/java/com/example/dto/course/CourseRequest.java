package com.example.dto.course;

import com.example.entity.enums.CourseLevel;
import com.example.entity.enums.PricingType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Data
public class CourseRequest {
    @NotBlank(message = "Title is required")
    @Size(min = 5, max = 200, message = "Title must be between 5 and 200 characters")
    private String title;

    private String shortDescription;
    private String description;
    private String thumbnailUrl;
    private String previewVideoUrl;
    private CourseLevel level = CourseLevel.BEGINNER;
    private PricingType pricingType = PricingType.ONE_TIME;
    private BigDecimal price;
    private BigDecimal discountPrice;
    private String language = "en";
    private UUID categoryId;
    private Set<String> tags;
    private List<String> requirements;
    private List<String> objectives;
}
