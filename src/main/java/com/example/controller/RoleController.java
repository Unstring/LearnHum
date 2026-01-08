package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.role.*;
import com.example.security.UserPrincipal;
import com.example.service.RoleService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/roles")
@RequiredArgsConstructor
@Tag(name = "Roles", description = "Role and permission management")
public class RoleController {

    private final RoleService roleService;

    // ==================== SYSTEM ROLES ====================
    @GetMapping("/system/list")
    @Operation(summary = "List all system roles")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<List<RoleResponse>>> listSystemRoles() {
        List<RoleResponse> roles = roleService.listSystemRoles();
        return ResponseEntity.ok(ApiResponse.success(roles));
    }

    @GetMapping("/fetch/{roleId}")
    @Operation(summary = "Fetch role by ID")
    public ResponseEntity<ApiResponse<RoleResponse>> fetchRole(@PathVariable UUID roleId) {
        RoleResponse role = roleService.getRole(roleId);
        return ResponseEntity.ok(ApiResponse.success(role));
    }

    // ==================== ORGANIZATION ROLES ====================
    @GetMapping("/organization/{organizationId}/list")
    @Operation(summary = "List organization-specific roles")
    public ResponseEntity<ApiResponse<List<RoleResponse>>> listOrganizationRoles(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        List<RoleResponse> roles = roleService.listOrganizationRoles(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.success(roles));
    }

    @GetMapping("/organization/{organizationId}/available")
    @Operation(summary = "List all available roles for organization (system + custom)")
    public ResponseEntity<ApiResponse<List<RoleResponse>>> listAvailableRoles(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        List<RoleResponse> roles = roleService.listAvailableRoles(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.success(roles));
    }

    @PostMapping("/organization/{organizationId}/create")
    @Operation(summary = "Create custom role for organization")
    public ResponseEntity<ApiResponse<RoleResponse>> createOrganizationRole(
            @PathVariable UUID organizationId,
            @Valid @RequestBody RoleRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        RoleResponse role = roleService.createOrganizationRole(organizationId, request, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(role, "Role created successfully"));
    }

    @PutMapping("/organization/{organizationId}/update/{roleId}")
    @Operation(summary = "Update organization role")
    public ResponseEntity<ApiResponse<RoleResponse>> updateOrganizationRole(
            @PathVariable UUID organizationId,
            @PathVariable UUID roleId,
            @Valid @RequestBody RoleRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        RoleResponse role = roleService.updateOrganizationRole(organizationId, roleId, request, principal);
        return ResponseEntity.ok(ApiResponse.success(role, "Role updated successfully"));
    }

    @DeleteMapping("/organization/{organizationId}/delete/{roleId}")
    @Operation(summary = "Delete organization role")
    public ResponseEntity<ApiResponse<Void>> deleteOrganizationRole(
            @PathVariable UUID organizationId,
            @PathVariable UUID roleId,
            @AuthenticationPrincipal UserPrincipal principal) {
        roleService.deleteOrganizationRole(organizationId, roleId, principal);
        return ResponseEntity.ok(ApiResponse.deleted("Role deleted successfully"));
    }

    // ==================== PERMISSIONS ====================
    @GetMapping("/permissions/list")
    @Operation(summary = "List all permissions")
    public ResponseEntity<ApiResponse<List<PermissionResponse>>> listPermissions() {
        List<PermissionResponse> permissions = roleService.listAllPermissions();
        return ResponseEntity.ok(ApiResponse.success(permissions));
    }

    @GetMapping("/permissions/by-category")
    @Operation(summary = "List permissions grouped by category")
    public ResponseEntity<ApiResponse<Map<String, List<PermissionResponse>>>> listPermissionsByCategory() {
        Map<String, List<PermissionResponse>> permissions = roleService.listPermissionsByCategory();
        return ResponseEntity.ok(ApiResponse.success(permissions));
    }

    // ==================== USER ROLE ASSIGNMENT ====================
    @PostMapping("/assign")
    @Operation(summary = "Assign role to user")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> assignRole(
            @Valid @RequestBody AssignRoleRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        roleService.assignRoleToUser(request.getUserId(), request.getRoleId(), principal);
        return ResponseEntity.ok(ApiResponse.success(null, "Role assigned successfully"));
    }

    @DeleteMapping("/remove/{userId}/{roleId}")
    @Operation(summary = "Remove role from user")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse<Void>> removeRole(
            @PathVariable UUID userId,
            @PathVariable UUID roleId,
            @AuthenticationPrincipal UserPrincipal principal) {
        roleService.removeRoleFromUser(userId, roleId, principal);
        return ResponseEntity.ok(ApiResponse.success(null, "Role removed successfully"));
    }
}
