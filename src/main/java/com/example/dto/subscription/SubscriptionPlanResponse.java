package com.example.dto.subscription;

import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Data
@Builder
public class SubscriptionPlanResponse {
    private UUID id;
    private String name;
    private String slug;
    private String description;
    private BigDecimal price;
    private Integer durationDays;
    private Integer trialDays;
    private boolean featured;
    private List<String> features;
    private Integer maxCourses;
    private boolean unlimitedAccess;
}
