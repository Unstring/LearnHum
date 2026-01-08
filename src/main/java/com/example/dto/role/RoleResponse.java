package com.example.dto.role;

import com.example.entity.enums.RoleType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.Set;
import java.util.UUID;

@Data
@Builder
public class RoleResponse {
    private UUID id;
    private String name;
    private String description;
    private RoleType type;
    private boolean active;
    private boolean editable;
    private int priority;
    private Set<PermissionInfo> permissions;
    private OrganizationInfo organization;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    public static class PermissionInfo {
        private UUID id;
        private String name;
        private String description;
        private String resource;
        private String action;
        private String category;
    }

    @Data
    @Builder
    public static class OrganizationInfo {
        private UUID id;
        private String name;
        private String slug;
    }
}
