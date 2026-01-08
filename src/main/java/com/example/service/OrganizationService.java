package com.example.service;

import com.example.dto.organization.*;
import com.example.entity.*;
import com.example.entity.enums.AuditAction;
import com.example.entity.enums.MemberStatus;
import com.example.entity.enums.RoleType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.*;
import com.example.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.text.Normalizer;
import java.time.LocalDateTime;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class OrganizationService {

    private final OrganizationRepository organizationRepository;
    private final OrganizationMemberRepository memberRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final AuditService auditService;

    private static final Pattern NONLATIN = Pattern.compile("[^\\w-]");
    private static final Pattern WHITESPACE = Pattern.compile("[\\s]");

    // ==================== ORGANIZATION CRUD ====================
    @Transactional
    public OrganizationResponse createOrganization(OrganizationRequest request, UserPrincipal principal) {
        User owner = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        String slug = generateSlug(request.getName());

        if (organizationRepository.existsByName(request.getName())) {
            throw new BadRequestException("Organization with this name already exists");
        }

        Organization org = Organization.builder()
                .name(request.getName())
                .slug(slug)
                .description(request.getDescription())
                .logoUrl(request.getLogoUrl())
                .website(request.getWebsite())
                .owner(owner)
                .active(true)
                .build();

        org = organizationRepository.save(org);

        // Create default organization roles
        createDefaultOrganizationRoles(org);

        // Add owner as admin member
        Role orgAdminRole = roleRepository.findByNameAndOrganization("ORG_ADMIN", org)
                .orElseThrow(() -> new RuntimeException("Default org admin role not created"));

        OrganizationMember ownerMember = OrganizationMember.builder()
                .organization(org)
                .user(owner)
                .role(orgAdminRole)
                .status(MemberStatus.ACTIVE)
                .joinedAt(LocalDateTime.now())
                .build();

        memberRepository.save(ownerMember);

        log.info("Organization created: {} by {}", org.getSlug(), owner.getEmail());

        // Audit log
        auditService.logSystemAction(principal, AuditAction.ORG_CREATE, "ORGANIZATION", org.getId(), org.getName());
        auditService.logOrganizationAction(org.getId(), principal, owner.getFullName(),
                AuditAction.ORG_CREATE, "ORGANIZATION", org.getId(), org.getName(),
                "Organization created");

        return mapToResponse(org);
    }

    @Transactional(readOnly = true)
    public OrganizationResponse getOrganization(UUID organizationId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateMemberAccess(org, principal);

        return mapToResponse(org);
    }

    @Transactional(readOnly = true)
    public OrganizationResponse getOrganizationBySlug(String slug) {
        Organization org = organizationRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "slug", slug));
        return mapToResponse(org);
    }

    @Transactional(readOnly = true)
    public List<OrganizationResponse> listMyOrganizations(UserPrincipal principal) {
        List<Organization> orgs = organizationRepository.findByUserId(principal.getId());
        return orgs.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public OrganizationResponse updateOrganization(UUID organizationId, OrganizationRequest request, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOwnerOrAdmin(org, principal);

        org.setName(request.getName());
        org.setDescription(request.getDescription());
        org.setLogoUrl(request.getLogoUrl());
        org.setWebsite(request.getWebsite());

        org = organizationRepository.save(org);
        log.info("Organization updated: {}", org.getSlug());

        return mapToResponse(org);
    }

    @Transactional
    public void deleteOrganization(UUID organizationId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOwnerOrAdmin(org, principal);

        org.setActive(false);
        org.softDelete();
        organizationRepository.save(org);
        log.info("Organization soft deleted: {} at {}", org.getSlug(), org.getDeletedAt());
    }

    // ==================== MEMBER MANAGEMENT ====================
    @Transactional(readOnly = true)
    public Page<MemberResponse> listMembers(UUID organizationId, Pageable pageable, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateMemberAccess(org, principal);

        return memberRepository.findByOrganization(org, pageable)
                .map(this::mapMemberToResponse);
    }

    @Transactional
    public MemberResponse inviteMember(UUID organizationId, MemberRequest request, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrgAdminAccess(org, principal);

        User inviter = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        if (memberRepository.existsByOrganizationAndUser(org, user)) {
            throw new BadRequestException("User is already a member of this organization");
        }

        Role role = roleRepository.findById(request.getRoleId())
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", request.getRoleId()));

        // Validate role belongs to org or is a system role
        if (role.isOrganizationRole() && 
            (role.getOrganization() == null || !role.getOrganization().getId().equals(organizationId))) {
            throw new BadRequestException("Invalid role for this organization");
        }

        OrganizationMember member = OrganizationMember.builder()
                .organization(org)
                .user(user)
                .role(role)
                .status(MemberStatus.PENDING)
                .invitedAt(LocalDateTime.now())
                .invitedByEmail(inviter.getEmail())
                .build();

        member = memberRepository.save(member);
        log.info("Member invited: {} to org: {}", user.getEmail(), org.getSlug());

        // TODO: Send invitation email

        return mapMemberToResponse(member);
    }

    @Transactional
    public MemberResponse updateMemberRole(UUID organizationId, UUID memberId, UUID roleId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrgAdminAccess(org, principal);

        OrganizationMember member = memberRepository.findById(memberId)
                .orElseThrow(() -> new ResourceNotFoundException("Member", "id", memberId));

        if (!member.getOrganization().getId().equals(organizationId)) {
            throw new AccessDeniedException("Member does not belong to this organization");
        }

        // Cannot change owner's role
        if (org.getOwner().getId().equals(member.getUser().getId())) {
            throw new BadRequestException("Cannot change organization owner's role");
        }

        Role role = roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role", "id", roleId));

        member.setRole(role);
        member = memberRepository.save(member);
        log.info("Member role updated: {} in org: {}", member.getUser().getEmail(), org.getSlug());

        return mapMemberToResponse(member);
    }

    @Transactional
    public void removeMember(UUID organizationId, UUID memberId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        validateOrgAdminAccess(org, principal);

        OrganizationMember member = memberRepository.findById(memberId)
                .orElseThrow(() -> new ResourceNotFoundException("Member", "id", memberId));

        if (!member.getOrganization().getId().equals(organizationId)) {
            throw new AccessDeniedException("Member does not belong to this organization");
        }

        // Cannot remove owner
        if (org.getOwner().getId().equals(member.getUser().getId())) {
            throw new BadRequestException("Cannot remove organization owner");
        }

        member.setStatus(MemberStatus.REMOVED);
        memberRepository.save(member);
        log.info("Member removed: {} from org: {}", member.getUser().getEmail(), org.getSlug());
    }

    @Transactional
    public MemberResponse acceptInvitation(UUID organizationId, UserPrincipal principal) {
        Organization org = organizationRepository.findById(organizationId)
                .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        OrganizationMember member = memberRepository.findByOrganizationAndUser(org, user)
                .orElseThrow(() -> new ResourceNotFoundException("Invitation not found"));

        if (member.getStatus() != MemberStatus.PENDING) {
            throw new BadRequestException("No pending invitation found");
        }

        member.setStatus(MemberStatus.ACTIVE);
        member.setJoinedAt(LocalDateTime.now());
        member = memberRepository.save(member);

        log.info("Invitation accepted: {} joined org: {}", user.getEmail(), org.getSlug());

        return mapMemberToResponse(member);
    }

    // ==================== CONTEXT SWITCHING ====================
    @Transactional
    public void switchOrganization(UUID organizationId, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        if (organizationId == null) {
            user.setCurrentOrganization(null);
        } else {
            Organization org = organizationRepository.findById(organizationId)
                    .orElseThrow(() -> new ResourceNotFoundException("Organization", "id", organizationId));

            // Verify user is a member
            memberRepository.findByOrganizationAndUser(org, user)
                    .filter(m -> m.getStatus() == MemberStatus.ACTIVE)
                    .orElseThrow(() -> new AccessDeniedException("You are not a member of this organization"));

            user.setCurrentOrganization(org);
        }

        userRepository.save(user);
        log.info("User {} switched to organization: {}", user.getEmail(), organizationId);
    }

    // ==================== HELPERS ====================
    private void createDefaultOrganizationRoles(Organization org) {
        // Get all permissions for org admin
        Set<Permission> allPermissions = new HashSet<>(permissionRepository.findAllActive());

        // ORG_ADMIN - Full access within organization
        Role orgAdmin = Role.builder()
                .name("ORG_ADMIN")
                .description("Organization administrator with full access")
                .type(RoleType.ORGANIZATION)
                .organization(org)
                .permissions(allPermissions)
                .priority(100)
                .editable(false)
                .active(true)
                .build();
        roleRepository.save(orgAdmin);

        // ORG_MANAGER - Can manage courses and users
        Set<Permission> managerPermissions = new HashSet<>();
        permissionRepository.findByName("course:create").ifPresent(managerPermissions::add);
        permissionRepository.findByName("course:read").ifPresent(managerPermissions::add);
        permissionRepository.findByName("course:update").ifPresent(managerPermissions::add);
        permissionRepository.findByName("course:publish").ifPresent(managerPermissions::add);
        permissionRepository.findByName("user:read").ifPresent(managerPermissions::add);

        Role orgManager = Role.builder()
                .name("ORG_MANAGER")
                .description("Organization manager")
                .type(RoleType.ORGANIZATION)
                .organization(org)
                .permissions(managerPermissions)
                .priority(50)
                .editable(true)
                .active(true)
                .build();
        roleRepository.save(orgManager);

        // ORG_MEMBER - Basic member access
        Set<Permission> memberPermissions = new HashSet<>();
        permissionRepository.findByName("course:read").ifPresent(memberPermissions::add);

        Role orgMember = Role.builder()
                .name("ORG_MEMBER")
                .description("Organization member")
                .type(RoleType.ORGANIZATION)
                .organization(org)
                .permissions(memberPermissions)
                .priority(10)
                .editable(true)
                .active(true)
                .build();
        roleRepository.save(orgMember);

        log.info("Default roles created for organization: {}", org.getSlug());
    }

    private void validateMemberAccess(Organization org, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        boolean isOwner = org.getOwner().getId().equals(user.getId());
        boolean isSystemAdmin = principal.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        boolean isMember = memberRepository.findByOrganizationAndUser(org, user)
                .map(m -> m.getStatus() == MemberStatus.ACTIVE)
                .orElse(false);

        if (!isOwner && !isSystemAdmin && !isMember) {
            throw new AccessDeniedException("You don't have access to this organization");
        }
    }

    private void validateOwnerOrAdmin(Organization org, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        boolean isOwner = org.getOwner().getId().equals(user.getId());
        boolean isSystemAdmin = principal.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (!isOwner && !isSystemAdmin) {
            throw new AccessDeniedException("Only organization owner or system admin can perform this action");
        }
    }

    private void validateOrgAdminAccess(Organization org, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        boolean isOwner = org.getOwner().getId().equals(user.getId());
        boolean isSystemAdmin = principal.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));

        if (isOwner || isSystemAdmin) return;

        // Check if user has ORG_ADMIN role in this organization
        OrganizationMember member = memberRepository.findByOrganizationAndUser(org, user)
                .orElseThrow(() -> new AccessDeniedException("You are not a member of this organization"));

        if (member.getStatus() != MemberStatus.ACTIVE) {
            throw new AccessDeniedException("Your membership is not active");
        }

        if (!member.getRole().getName().equals("ORG_ADMIN")) {
            throw new AccessDeniedException("Only organization admins can perform this action");
        }
    }

    private String generateSlug(String name) {
        String nowhitespace = WHITESPACE.matcher(name).replaceAll("-");
        String normalized = Normalizer.normalize(nowhitespace, Normalizer.Form.NFD);
        String slug = NONLATIN.matcher(normalized).replaceAll("");
        slug = slug.toLowerCase(Locale.ENGLISH);

        if (organizationRepository.existsBySlug(slug)) {
            slug = slug + "-" + UUID.randomUUID().toString().substring(0, 8);
        }
        return slug;
    }

    private OrganizationResponse mapToResponse(Organization org) {
        long memberCount = memberRepository.countActiveMembers(org);

        return OrganizationResponse.builder()
                .id(org.getId())
                .name(org.getName())
                .slug(org.getSlug())
                .description(org.getDescription())
                .logoUrl(org.getLogoUrl())
                .website(org.getWebsite())
                .active(org.isActive())
                .owner(OrganizationResponse.OwnerInfo.builder()
                        .id(org.getOwner().getId())
                        .email(org.getOwner().getEmail())
                        .fullName(org.getOwner().getFullName())
                        .build())
                .memberCount(memberCount)
                .createdAt(org.getCreatedAt())
                .updatedAt(org.getUpdatedAt())
                .build();
    }

    private MemberResponse mapMemberToResponse(OrganizationMember member) {
        return MemberResponse.builder()
                .id(member.getId())
                .user(MemberResponse.UserInfo.builder()
                        .id(member.getUser().getId())
                        .email(member.getUser().getEmail())
                        .firstName(member.getUser().getFirstName())
                        .lastName(member.getUser().getLastName())
                        .profileImageUrl(member.getUser().getProfileImageUrl())
                        .build())
                .role(MemberResponse.RoleInfo.builder()
                        .id(member.getRole().getId())
                        .name(member.getRole().getName())
                        .description(member.getRole().getDescription())
                        .build())
                .status(member.getStatus())
                .joinedAt(member.getJoinedAt())
                .invitedAt(member.getInvitedAt())
                .invitedByEmail(member.getInvitedByEmail())
                .build();
    }
}
