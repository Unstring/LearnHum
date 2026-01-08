package com.example.controller;

import com.example.dto.audit.AuditLogResponse;
import com.example.dto.audit.AuditSearchRequest;
import com.example.dto.common.ApiResponse;
import com.example.security.UserPrincipal;
import com.example.service.AuditService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/audit")
@RequiredArgsConstructor
@Tag(name = "Audit Logs", description = "Audit log management")
public class AuditController {

    private final AuditService auditService;

    // ==================== SYSTEM AUDIT LOGS (Admin Only) ====================

    @GetMapping("/system/list")
    @Operation(summary = "List system audit logs")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> listSystemLogs(
            @PageableDefault(size = 50, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<AuditLogResponse> page = auditService.searchSystemLogs(new AuditSearchRequest(), pageable);
        return ResponseEntity.ok(ApiResponse.<AuditLogResponse>list(page.getContent(), page));
    }

    @GetMapping("/system/search")
    @Operation(summary = "Search system audit logs")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> searchSystemLogs(
            @ModelAttribute AuditSearchRequest request,
            @PageableDefault(size = 50, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<AuditLogResponse> page = auditService.searchSystemLogs(request, pageable);
        return ResponseEntity.ok(ApiResponse.<AuditLogResponse>list(page.getContent(), page));
    }

    // ==================== ORGANIZATION AUDIT LOGS ====================

    @GetMapping("/organization/{organizationId}/list")
    @Operation(summary = "List organization audit logs")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> listOrganizationLogs(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal,
            @PageableDefault(size = 50, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        // Access validation is done in service
        Page<AuditLogResponse> page = auditService.getOrganizationLogs(organizationId, pageable);
        return ResponseEntity.ok(ApiResponse.<AuditLogResponse>list(page.getContent(), page));
    }

    @GetMapping("/organization/{organizationId}/search")
    @Operation(summary = "Search organization audit logs")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> searchOrganizationLogs(
            @PathVariable UUID organizationId,
            @ModelAttribute AuditSearchRequest request,
            @AuthenticationPrincipal UserPrincipal principal,
            @PageableDefault(size = 50, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<AuditLogResponse> page = auditService.searchOrganizationLogs(organizationId, request, pageable);
        return ResponseEntity.ok(ApiResponse.<AuditLogResponse>list(page.getContent(), page));
    }

    @GetMapping("/organization/{organizationId}/resource/{resourceType}/{resourceId}")
    @Operation(summary = "Get resource change history")
    public ResponseEntity<ApiResponse<List<AuditLogResponse>>> getResourceHistory(
            @PathVariable UUID organizationId,
            @PathVariable String resourceType,
            @PathVariable UUID resourceId,
            @AuthenticationPrincipal UserPrincipal principal,
            @PageableDefault(size = 50, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<AuditLogResponse> page = auditService.getResourceHistory(organizationId, resourceType, resourceId, pageable);
        return ResponseEntity.ok(ApiResponse.<AuditLogResponse>list(page.getContent(), page));
    }
}
