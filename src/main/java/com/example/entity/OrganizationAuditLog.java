package com.example.entity;

import com.example.entity.enums.AuditAction;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Organization-level audit log for SaaS owners and their team.
 * Tracks all organization-specific operations.
 * 
 * Optimizations:
 * - Partitioned by organization_id and created_at
 * - Indexed for organization-scoped queries
 * - Separate from system logs for faster org-specific queries
 * - Retention policy can be different per organization
 */
@Entity
@Table(name = "organization_audit_logs", indexes = {
    @Index(name = "idx_org_audit_org_created", columnList = "organizationId, createdAt"),
    @Index(name = "idx_org_audit_actor", columnList = "organizationId, actorId"),
    @Index(name = "idx_org_audit_action", columnList = "organizationId, action"),
    @Index(name = "idx_org_audit_resource", columnList = "organizationId, resourceType, resourceId"),
    @Index(name = "idx_org_audit_created_at", columnList = "createdAt")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrganizationAuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // Organization scope
    @Column(nullable = false)
    private UUID organizationId;

    // Who performed the action
    @Column(nullable = false)
    private UUID actorId;

    @Column(nullable = false)
    private String actorEmail;

    private String actorName;

    private UUID actorRoleId; // Role within organization

    private String actorRoleName;

    // What action was performed
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private AuditAction action;

    // What resource was affected
    @Column(nullable = false, length = 50)
    private String resourceType; // e.g., "COURSE", "MEMBER", "ROLE"

    private UUID resourceId;

    private String resourceName;

    // Change details
    @Column(columnDefinition = "TEXT")
    private String oldValue;

    @Column(columnDefinition = "TEXT")
    private String newValue;

    @Column(columnDefinition = "TEXT")
    private String changes;

    // Description for UI display
    @Column(length = 500)
    private String description;

    // Request context
    @Column(length = 45)
    private String ipAddress;

    @Column(length = 500)
    private String userAgent;

    // Result
    @Column(nullable = false)
    @Builder.Default
    private boolean success = true;

    @Column(length = 500)
    private String errorMessage;

    // Additional metadata
    @Column(columnDefinition = "TEXT")
    private String metadata;

    // Timing
    @Column(nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
