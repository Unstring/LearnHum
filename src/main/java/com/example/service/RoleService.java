package com.example.service;

import com.example.dto.role.PermissionResponse;
import com.example.dto.role.RoleRequest;
import com.example.dto.role.RoleResponse;
import com.example.entity.Organization;
import com.example.entity.Permission;
import com.example.entity.Role;
import com.example.entity.User;
import com.example.entity.enums.RoleType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.OrganizationRepository;
import com.example.repository.PermissionRepository;
import com.example.repository.RoleRepository;
import com.example.repository.UserRepository;
import com.example.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class RoleService {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final UserRepository userRepository;
    private final OrganizationRepository organizationRepository;

    // ==================== SYSTEM ROLES ====================
    @Transactional(readOnly = true)
    public List<RoleResponse> listSystemRoles() {
        return roleRepository.findAllSystemRoles().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public RoleResponse getRole(UUID roleId) {
        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));
        return mapToResponse(role);
    }

    // ==================== ORGANIZATION ROLES ====================
    @Transactional(readOnly = true)
    public List<RoleResponse> listOrganizationRoles(UUID organizationId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrganizationAccess(org, principal);

        return roleRepository.findByOrganizationId(organizationId).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<RoleResponse> listAvailableRoles(UUID organizationId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrganizationAccess(org, principal);

        return roleRepository.findAvailableRolesForOrganization(org).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public RoleResponse createOrganizationRole(UUID organizationId, RoleRequest request, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrganizationAdmin(org, principal);

        if (roleRepository.existsByNameAndOrganization(request.getName().toUpperCase(), org)) {
            throw new BadRequestException("Role with this name already exists in the organization");
        }

        Set<Permission> permissions = new HashSet<>();
        if (request.getPermissionIds() != null && !request.getPermissionIds().isEmpty()) {
            permissions = new HashSet<>(permissionRepository.findAllById(request.getPermissionIds()));
        }

        Role role = Role.builder()
                .name(request.getName().toUpperCase())
                .description(request.getDescription())
                .type(RoleType.ORGANIZATION)
                .organization(org)
                .permissions(permissions)
                .priority(request.getPriority())
                .editable(true)
                .active(true)
                .build();

        role = roleRepository.save(role);
        log.info("Organization role created: {} for org: {}", role.getName(), org.getSlug());

        return mapToResponse(role);
    }

    @Transactional
    public RoleResponse updateOrganizationRole(UUID organizationId, UUID roleId, RoleRequest request, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrganizationAdmin(org, principal);

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));

        if (!role.isEditable()) {
            throw new BadRequestException("This role cannot be edited");
        }

        if (role.isSystemRole()) {
            throw new BadRequestException("System roles cannot be modified");
        }

        if (role.getOrganization() == null || !role.getOrganization().getId().equals(organizationId)) {
            throw new AccessDeniedException("Role does not belong to this organization");
        }

        // Check name uniqueness if changed
        if (!role.getName().equals(request.getName().toUpperCase())) {
            if (roleRepository.existsByNameAndOrganization(request.getName().toUpperCase(), org)) {
                throw new BadRequestException("Role with this name already exists");
            }
            role.setName(request.getName().toUpperCase());
        }

        role.setDescription(request.getDescription());
        role.setPriority(request.getPriority());

        if (request.getPermissionIds() != null) {
            Set<Permission> permissions = new HashSet<>(permissionRepository.findAllById(request.getPermissionIds()));
            role.setPermissions(permissions);
        }

        role = roleRepository.save(role);
        log.info("Organization role updated: {}", role.getName());

        return mapToResponse(role);
    }

    @Transactional
    public void deleteOrganizationRole(UUID organizationId, UUID roleId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrganizationAdmin(org, principal);

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));

        if (role.isSystemRole()) {
            throw new BadRequestException("System roles cannot be deleted");
        }

        if (role.getOrganization() == null || !role.getOrganization().getId().equals(organizationId)) {
            throw new AccessDeniedException("Role does not belong to this organization");
        }

        // Soft delete
        role.setActive(false);
        role.softDelete();
        roleRepository.save(role);
        log.info("Organization role soft deleted: {} at {}", role.getName(), role.getDeletedAt());
    }

    // ==================== PERMISSIONS ====================
    @Transactional(readOnly = true)
    public List<PermissionResponse> listAllPermissions() {
        return permissionRepository.findAllActive().stream()
                .map(this::mapPermissionToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public Map<String, List<PermissionResponse>> listPermissionsByCategory() {
        List<Permission> permissions = permissionRepository.findAllActive();
        return permissions.stream()
                .map(this::mapPermissionToResponse)
                .collect(Collectors.groupingBy(
                        p -> p.getCategory() != null ? p.getCategory() : "General"
                ));
    }

    // ==================== USER ROLE ASSIGNMENT ====================
    @Transactional
    public void assignRoleToUser(UUID userId, UUID roleId, UserPrincipal principal) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));

        // Only admins can assign system roles
        if (role.isSystemRole()) {
            validateSystemAdmin(principal);
        }

        user.getRoles().add(role);
        userRepository.save(user);
        log.info("Role {} assigned to user {}", role.getName(), user.getEmail());
    }

    @Transactional
    public void removeRoleFromUser(UUID userId, UUID roleId, UserPrincipal principal) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));

        if (role.isSystemRole()) {
            validateSystemAdmin(principal);
        }

        user.getRoles().remove(role);
        userRepository.save(user);
        log.info("Role {} removed from user {}", role.getName(), user.getEmail());
    }

    // ==================== HELPERS ====================
    private void validateOrganizationAccess(Organization org, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        boolean isOwner = org.getOwner().getId().equals(user.getId());
        boolean isAdmin = principal.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (!isOwner && !isAdmin) {
            throw new AccessDeniedException("You don't have access to this organization");
        }
    }

    private void validateOrganizationAdmin(Organization org, UserPrincipal principal) {
        validateOrganizationAccess(org, principal);
    }

    private void validateSystemAdmin(UserPrincipal principal) {
        boolean isAdmin = principal.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (!isAdmin) {
            throw new AccessDeniedException("Only system administrators can perform this action");
        }
    }

    private RoleResponse mapToResponse(Role role) {
        Set<RoleResponse.PermissionInfo> permissions = role.getPermissions().stream()
                .map(p -> RoleResponse.PermissionInfo.builder()
                        .id(p.getId())
                        .name(p.getName())
                        .description(p.getDescription())
                        .resource(p.getResource())
                        .action(p.getAction())
                        .category(p.getCategory())
                        .build())
                .collect(Collectors.toSet());

        RoleResponse.OrganizationInfo orgInfo = null;
        if (role.getOrganization() != null) {
            orgInfo = RoleResponse.OrganizationInfo.builder()
                    .id(role.getOrganization().getId())
                    .name(role.getOrganization().getName())
                    .slug(role.getOrganization().getSlug())
                    .build();
        }

        return RoleResponse.builder()
                .id(role.getId())
                .name(role.getName())
                .description(role.getDescription())
                .type(role.getType())
                .active(role.isActive())
                .editable(role.isEditable())
                .priority(role.getPriority())
                .permissions(permissions)
                .organization(orgInfo)
                .createdAt(role.getCreatedAt())
                .updatedAt(role.getUpdatedAt())
                .build();
    }

    private PermissionResponse mapPermissionToResponse(Permission permission) {
        return PermissionResponse.builder()
                .id(permission.getId())
                .name(permission.getName())
                .description(permission.getDescription())
                .resource(permission.getResource())
                .action(permission.getAction())
                .category(permission.getCategory())
                .displayOrder(permission.getDisplayOrder())
                .active(permission.isActive())
                .build();
    }
}
