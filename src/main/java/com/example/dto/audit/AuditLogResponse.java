package com.example.dto.audit;

import com.example.entity.enums.AuditAction;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;
import java.util.UUID;

@Data
@Builder
public class AuditLogResponse {
    private UUID id;
    private UUID organizationId;
    private UUID actorId;
    private String actorEmail;
    private String actorName;
    private String actorRole;
    private AuditAction action;
    private String resourceType;
    private UUID resourceId;
    private String resourceName;
    private String description;
    private String changes;
    private String ipAddress;
    private boolean success;
    private String errorMessage;
    private LocalDateTime createdAt;
}
