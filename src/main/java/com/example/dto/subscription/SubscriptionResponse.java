package com.example.dto.subscription;

import com.example.entity.enums.SubscriptionStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class SubscriptionResponse {
    private UUID id;
    private SubscriptionStatus status;
    private LocalDateTime startDate;
    private LocalDateTime endDate;
    private LocalDateTime trialEndDate;
    private LocalDateTime cancelledAt;
    private String cancellationReason;
    private boolean autoRenew;
    private PlanInfo plan;

    @Data
    @Builder
    public static class PlanInfo {
        private UUID id;
        private String name;
        private String slug;
    }
}
