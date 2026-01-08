package com.example.dto.course;

import com.example.entity.enums.CourseLevel;
import com.example.entity.enums.PricingType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CourseFilterRequest {
    // Search
    private String search;
    
    // Category filter
    private List<String> categories;
    
    // Level filter
    private List<CourseLevel> levels;
    
    // Price filters
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Boolean isFree;
    
    // Pricing type
    private PricingType pricingType;
    
    // Rating filter
    private Double minRating;
    
    // Duration filter (in minutes)
    private Integer minDuration;
    private Integer maxDuration;
    
    // Language filter
    private List<String> languages;
    
    // Featured only
    private Boolean featuredOnly;
    
    // Instructor filter
    private String instructorId;
    
    // Tags filter
    private List<String> tags;
    
    // Sorting
    private String sortBy; // price, rating, popularity, newest, title
    private String sortDirection; // asc, desc
    
    // Pagination
    private Integer page;
    private Integer size;
}
