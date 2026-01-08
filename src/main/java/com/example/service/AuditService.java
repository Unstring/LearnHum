package com.example.service;

import com.example.dto.audit.AuditLogResponse;
import com.example.dto.audit.AuditSearchRequest;
import com.example.entity.OrganizationAuditLog;
import com.example.entity.SystemAuditLog;
import com.example.entity.enums.AuditAction;
import com.example.repository.OrganizationAuditLogRepository;
import com.example.repository.SystemAuditLogRepository;
import com.example.security.UserPrincipal;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.context.request.RequestContextHolder;
import org.springframework.web.context.request.ServletRequestAttributes;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class AuditService {

    private final SystemAuditLogRepository systemAuditLogRepository;
    private final OrganizationAuditLogRepository orgAuditLogRepository;
    private final ObjectMapper objectMapper;

    // ==================== SYSTEM AUDIT LOGGING ====================

    @Async("auditExecutor")
    @Transactional
    public void logSystemAction(
            UserPrincipal actor,
            AuditAction action,
            String resourceType,
            UUID resourceId,
            String resourceName,
            Object oldValue,
            Object newValue,
            boolean success,
            String errorMessage) {

        try {
            HttpServletRequest request = getCurrentRequest();

            SystemAuditLog auditLog = SystemAuditLog.builder()
                    .actorId(actor.getId())
                    .actorEmail(actor.getEmail())
                    .actorRole(getHighestRole(actor))
                    .action(action)
                    .resourceType(resourceType)
                    .resourceId(resourceId)
                    .resourceName(resourceName)
                    .oldValue(toJson(oldValue))
                    .newValue(toJson(newValue))
                    .changes(computeChanges(oldValue, newValue))
                    .ipAddress(getClientIp(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .requestId(request != null ? request.getHeader("X-Request-ID") : null)
                    .httpMethod(request != null ? request.getMethod() : null)
                    .requestPath(request != null ? request.getRequestURI() : null)
                    .success(success)
                    .errorMessage(errorMessage)
                    .createdAt(LocalDateTime.now())
                    .build();

            systemAuditLogRepository.save(auditLog);
            log.debug("System audit log created: {} {} {}", action, resourceType, resourceId);

        } catch (Exception e) {
            log.error("Failed to create system audit log", e);
        }
    }

    public void logSystemAction(UserPrincipal actor, AuditAction action, String resourceType, 
                                UUID resourceId, String resourceName) {
        logSystemAction(actor, action, resourceType, resourceId, resourceName, null, null, true, null);
    }

    public void logSystemAction(UserPrincipal actor, AuditAction action, String resourceType,
                                UUID resourceId, String resourceName, Object newValue) {
        logSystemAction(actor, action, resourceType, resourceId, resourceName, null, newValue, true, null);
    }

    // ==================== ORGANIZATION AUDIT LOGGING ====================

    @Async("auditExecutor")
    @Transactional
    public void logOrganizationAction(
            UUID organizationId,
            UserPrincipal actor,
            String actorName,
            UUID actorRoleId,
            String actorRoleName,
            AuditAction action,
            String resourceType,
            UUID resourceId,
            String resourceName,
            String description,
            Object oldValue,
            Object newValue,
            boolean success,
            String errorMessage) {

        try {
            HttpServletRequest request = getCurrentRequest();

            OrganizationAuditLog auditLog = OrganizationAuditLog.builder()
                    .organizationId(organizationId)
                    .actorId(actor.getId())
                    .actorEmail(actor.getEmail())
                    .actorName(actorName)
                    .actorRoleId(actorRoleId)
                    .actorRoleName(actorRoleName)
                    .action(action)
                    .resourceType(resourceType)
                    .resourceId(resourceId)
                    .resourceName(resourceName)
                    .description(description)
                    .oldValue(toJson(oldValue))
                    .newValue(toJson(newValue))
                    .changes(computeChanges(oldValue, newValue))
                    .ipAddress(getClientIp(request))
                    .userAgent(request != null ? request.getHeader("User-Agent") : null)
                    .success(success)
                    .errorMessage(errorMessage)
                    .createdAt(LocalDateTime.now())
                    .build();

            orgAuditLogRepository.save(auditLog);
            log.debug("Organization audit log created: {} {} {} in org {}", action, resourceType, resourceId, organizationId);

        } catch (Exception e) {
            log.error("Failed to create organization audit log", e);
        }
    }

    public void logOrganizationAction(UUID organizationId, UserPrincipal actor, String actorName,
                                      AuditAction action, String resourceType, UUID resourceId,
                                      String resourceName, String description) {
        logOrganizationAction(organizationId, actor, actorName, null, null, action, resourceType,
                resourceId, resourceName, description, null, null, true, null);
    }

    // ==================== QUERY METHODS ====================

    @Transactional(readOnly = true)
    public Page<AuditLogResponse> searchSystemLogs(AuditSearchRequest request, Pageable pageable) {
        Page<SystemAuditLog> logs = systemAuditLogRepository.search(
                request.getActorId(),
                request.getAction(),
                request.getResourceType(),
                request.getStartDate(),
                request.getEndDate(),
                pageable);

        return logs.map(this::mapSystemLogToResponse);
    }

    @Transactional(readOnly = true)
    public Page<AuditLogResponse> searchOrganizationLogs(UUID organizationId, AuditSearchRequest request, Pageable pageable) {
        Page<OrganizationAuditLog> logs = orgAuditLogRepository.search(
                organizationId,
                request.getActorId(),
                request.getAction(),
                request.getResourceType(),
                request.getStartDate(),
                request.getEndDate(),
                pageable);

        return logs.map(this::mapOrgLogToResponse);
    }

    @Transactional(readOnly = true)
    public Page<AuditLogResponse> getOrganizationLogs(UUID organizationId, Pageable pageable) {
        return orgAuditLogRepository.findByOrganizationIdOrderByCreatedAtDesc(organizationId, pageable)
                .map(this::mapOrgLogToResponse);
    }

    @Transactional(readOnly = true)
    public Page<AuditLogResponse> getResourceHistory(UUID organizationId, String resourceType, UUID resourceId, Pageable pageable) {
        return orgAuditLogRepository.findByOrganizationIdAndResourceTypeAndResourceIdOrderByCreatedAtDesc(
                organizationId, resourceType, resourceId, pageable)
                .map(this::mapOrgLogToResponse);
    }

    // ==================== HELPERS ====================

    private HttpServletRequest getCurrentRequest() {
        try {
            ServletRequestAttributes attrs = (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
            return attrs != null ? attrs.getRequest() : null;
        } catch (Exception e) {
            return null;
        }
    }

    private String getClientIp(HttpServletRequest request) {
        if (request == null) return null;

        String ip = request.getHeader("X-Forwarded-For");
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getHeader("X-Real-IP");
        }
        if (ip == null || ip.isEmpty() || "unknown".equalsIgnoreCase(ip)) {
            ip = request.getRemoteAddr();
        }
        // Handle multiple IPs in X-Forwarded-For
        if (ip != null && ip.contains(",")) {
            ip = ip.split(",")[0].trim();
        }
        return ip;
    }

    private String getHighestRole(UserPrincipal actor) {
        return actor.getAuthorities().stream()
                .map(a -> a.getAuthority())
                .filter(a -> a.startsWith("ROLE_"))
                .map(a -> a.substring(5))
                .findFirst()
                .orElse("USER");
    }

    private String toJson(Object obj) {
        if (obj == null) return null;
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (JsonProcessingException e) {
            log.warn("Failed to serialize object to JSON", e);
            return obj.toString();
        }
    }

    private String computeChanges(Object oldValue, Object newValue) {
        if (oldValue == null || newValue == null) return null;
        // Simple diff - in production, use a proper diff library
        try {
            Map<String, Object> oldMap = objectMapper.convertValue(oldValue, Map.class);
            Map<String, Object> newMap = objectMapper.convertValue(newValue, Map.class);

            StringBuilder changes = new StringBuilder("{");
            boolean first = true;
            for (String key : newMap.keySet()) {
                Object oldVal = oldMap.get(key);
                Object newVal = newMap.get(key);
                if (oldVal == null && newVal == null) continue;
                if (oldVal != null && oldVal.equals(newVal)) continue;

                if (!first) changes.append(",");
                changes.append("\"").append(key).append("\":{");
                changes.append("\"old\":").append(toJson(oldVal));
                changes.append(",\"new\":").append(toJson(newVal));
                changes.append("}");
                first = false;
            }
            changes.append("}");
            return changes.toString();
        } catch (Exception e) {
            return null;
        }
    }

    private AuditLogResponse mapSystemLogToResponse(SystemAuditLog log) {
        return AuditLogResponse.builder()
                .id(log.getId())
                .actorId(log.getActorId())
                .actorEmail(log.getActorEmail())
                .actorRole(log.getActorRole())
                .action(log.getAction())
                .resourceType(log.getResourceType())
                .resourceId(log.getResourceId())
                .resourceName(log.getResourceName())
                .changes(log.getChanges())
                .ipAddress(log.getIpAddress())
                .success(log.isSuccess())
                .errorMessage(log.getErrorMessage())
                .createdAt(log.getCreatedAt())
                .build();
    }

    private AuditLogResponse mapOrgLogToResponse(OrganizationAuditLog log) {
        return AuditLogResponse.builder()
                .id(log.getId())
                .organizationId(log.getOrganizationId())
                .actorId(log.getActorId())
                .actorEmail(log.getActorEmail())
                .actorName(log.getActorName())
                .actorRole(log.getActorRoleName())
                .action(log.getAction())
                .resourceType(log.getResourceType())
                .resourceId(log.getResourceId())
                .resourceName(log.getResourceName())
                .description(log.getDescription())
                .changes(log.getChanges())
                .ipAddress(log.getIpAddress())
                .success(log.isSuccess())
                .errorMessage(log.getErrorMessage())
                .createdAt(log.getCreatedAt())
                .build();
    }
}
