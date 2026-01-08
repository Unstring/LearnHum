package com.example.dto.organization;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class OrganizationResponse {
    private UUID id;
    private String name;
    private String slug;
    private String description;
    private String logoUrl;
    private String website;
    private boolean active;
    private OwnerInfo owner;
    private long memberCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    public static class OwnerInfo {
        private UUID id;
        private String email;
        private String fullName;
    }
}
