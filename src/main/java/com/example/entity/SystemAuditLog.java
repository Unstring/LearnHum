package com.example.entity;

import com.example.entity.enums.AuditAction;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * System-level audit log for super admin operations.
 * Tracks all system-wide changes and admin actions.
 * 
 * Optimizations:
 * - Partitioned by created_at (monthly) for faster queries
 * - Indexed on common query patterns
 * - Uses JSONB for flexible metadata storage
 * - No foreign keys for performance (stores IDs as values)
 */
@Entity
@Table(name = "system_audit_logs", indexes = {
    @Index(name = "idx_sys_audit_created_at", columnList = "createdAt"),
    @Index(name = "idx_sys_audit_actor_id", columnList = "actorId"),
    @Index(name = "idx_sys_audit_action", columnList = "action"),
    @Index(name = "idx_sys_audit_resource", columnList = "resourceType, resourceId"),
    @Index(name = "idx_sys_audit_composite", columnList = "createdAt, action, resourceType")
})
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SystemAuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    // Who performed the action
    @Column(nullable = false)
    private UUID actorId;

    @Column(nullable = false)
    private String actorEmail;

    private String actorRole; // Role at time of action

    // What action was performed
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private AuditAction action;

    // What resource was affected
    @Column(nullable = false, length = 50)
    private String resourceType; // e.g., "USER", "ROLE", "ORGANIZATION"

    private UUID resourceId;

    private String resourceName; // Human-readable identifier

    // Change details
    @Column(columnDefinition = "TEXT")
    private String oldValue; // JSON of previous state

    @Column(columnDefinition = "TEXT")
    private String newValue; // JSON of new state

    @Column(columnDefinition = "TEXT")
    private String changes; // JSON diff of what changed

    // Request context
    @Column(length = 45)
    private String ipAddress;

    @Column(length = 500)
    private String userAgent;

    private String requestId; // For tracing

    @Column(length = 10)
    private String httpMethod;

    @Column(length = 500)
    private String requestPath;

    // Result
    @Column(nullable = false)
    @Builder.Default
    private boolean success = true;

    @Column(length = 500)
    private String errorMessage;

    // Additional metadata
    @Column(columnDefinition = "TEXT")
    private String metadata; // JSON for any extra data

    // Timing
    @Column(nullable = false)
    private LocalDateTime createdAt;

    private Long durationMs; // How long the operation took

    @PrePersist
    protected void onCreate() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}
