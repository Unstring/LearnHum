package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.organization.*;
import com.example.security.UserPrincipal;
import com.example.service.OrganizationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/organizations")
@RequiredArgsConstructor
@Tag(name = "Organizations", description = "Organization management")
public class OrganizationController {

    private final OrganizationService organizationService;

    // ==================== ORGANIZATION CRUD ====================
    @PostMapping("/create")
    @Operation(summary = "Create a new organization")
    public ResponseEntity<ApiResponse<OrganizationResponse>> create(
            @Valid @RequestBody OrganizationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        OrganizationResponse response = organizationService.createOrganization(request, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(response, "Organization created successfully"));
    }

    @GetMapping("/fetch/{organizationId}")
    @Operation(summary = "Fetch organization by ID")
    public ResponseEntity<ApiResponse<OrganizationResponse>> fetch(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        OrganizationResponse response = organizationService.getOrganization(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/fetch/slug/{slug}")
    @Operation(summary = "Fetch organization by slug")
    public ResponseEntity<ApiResponse<OrganizationResponse>> fetchBySlug(@PathVariable String slug) {
        OrganizationResponse response = organizationService.getOrganizationBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/list/my")
    @Operation(summary = "List my organizations")
    public ResponseEntity<ApiResponse<List<OrganizationResponse>>> listMyOrganizations(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<OrganizationResponse> orgs = organizationService.listMyOrganizations(principal);
        return ResponseEntity.ok(ApiResponse.success(orgs));
    }

    @PutMapping("/update/{organizationId}")
    @Operation(summary = "Update organization")
    public ResponseEntity<ApiResponse<OrganizationResponse>> update(
            @PathVariable UUID organizationId,
            @Valid @RequestBody OrganizationRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        OrganizationResponse response = organizationService.updateOrganization(organizationId, request, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Organization updated successfully"));
    }

    @DeleteMapping("/delete/{organizationId}")
    @Operation(summary = "Delete organization")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        organizationService.deleteOrganization(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.deleted("Organization deleted successfully"));
    }

    // ==================== MEMBER MANAGEMENT ====================
    @GetMapping("/{organizationId}/members/list")
    @Operation(summary = "List organization members")
    public ResponseEntity<ApiResponse<List<MemberResponse>>> listMembers(
            @PathVariable UUID organizationId,
            @PageableDefault(size = 20, sort = "joinedAt", direction = Sort.Direction.DESC) Pageable pageable,
            @AuthenticationPrincipal UserPrincipal principal) {
        Page<MemberResponse> page = organizationService.listMembers(organizationId, pageable, principal);
        return ResponseEntity.ok(ApiResponse.<MemberResponse>list(page.getContent(), page));
    }

    @PostMapping("/{organizationId}/members/invite")
    @Operation(summary = "Invite member to organization")
    public ResponseEntity<ApiResponse<MemberResponse>> inviteMember(
            @PathVariable UUID organizationId,
            @Valid @RequestBody MemberRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        MemberResponse response = organizationService.inviteMember(organizationId, request, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(response, "Invitation sent successfully"));
    }

    @PutMapping("/{organizationId}/members/{memberId}/role/{roleId}")
    @Operation(summary = "Update member role")
    public ResponseEntity<ApiResponse<MemberResponse>> updateMemberRole(
            @PathVariable UUID organizationId,
            @PathVariable UUID memberId,
            @PathVariable UUID roleId,
            @AuthenticationPrincipal UserPrincipal principal) {
        MemberResponse response = organizationService.updateMemberRole(organizationId, memberId, roleId, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Member role updated"));
    }

    @DeleteMapping("/{organizationId}/members/{memberId}")
    @Operation(summary = "Remove member from organization")
    public ResponseEntity<ApiResponse<Void>> removeMember(
            @PathVariable UUID organizationId,
            @PathVariable UUID memberId,
            @AuthenticationPrincipal UserPrincipal principal) {
        organizationService.removeMember(organizationId, memberId, principal);
        return ResponseEntity.ok(ApiResponse.deleted("Member removed successfully"));
    }

    @PostMapping("/{organizationId}/members/accept")
    @Operation(summary = "Accept organization invitation")
    public ResponseEntity<ApiResponse<MemberResponse>> acceptInvitation(
            @PathVariable UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        MemberResponse response = organizationService.acceptInvitation(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Invitation accepted"));
    }

    // ==================== CONTEXT SWITCHING ====================
    @PostMapping("/switch/{organizationId}")
    @Operation(summary = "Switch to organization context")
    public ResponseEntity<ApiResponse<Void>> switchOrganization(
            @PathVariable(required = false) UUID organizationId,
            @AuthenticationPrincipal UserPrincipal principal) {
        organizationService.switchOrganization(organizationId, principal);
        return ResponseEntity.ok(ApiResponse.success(null, "Organization context switched"));
    }

    @PostMapping("/switch/clear")
    @Operation(summary = "Clear organization context")
    public ResponseEntity<ApiResponse<Void>> clearOrganizationContext(
            @AuthenticationPrincipal UserPrincipal principal) {
        organizationService.switchOrganization(null, principal);
        return ResponseEntity.ok(ApiResponse.success(null, "Organization context cleared"));
    }
}
