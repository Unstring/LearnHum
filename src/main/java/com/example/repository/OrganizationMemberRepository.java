package com.example.repository;

import com.example.entity.Organization;
import com.example.entity.OrganizationMember;
import com.example.entity.User;
import com.example.entity.enums.MemberStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrganizationMemberRepository extends JpaRepository<OrganizationMember, UUID> {
    Optional<OrganizationMember> findByOrganizationAndUser(Organization organization, User user);
    
    Optional<OrganizationMember> findByOrganizationIdAndUserId(UUID organizationId, UUID userId);
    
    List<OrganizationMember> findByOrganizationAndStatus(Organization organization, MemberStatus status);
    
    Page<OrganizationMember> findByOrganization(Organization organization, Pageable pageable);
    
    List<OrganizationMember> findByUserAndStatus(User user, MemberStatus status);
    
    boolean existsByOrganizationAndUser(Organization organization, User user);
    
    @Query("SELECT COUNT(m) FROM OrganizationMember m WHERE m.organization = :org AND m.status = 'ACTIVE'")
    long countActiveMembers(Organization org);
    
    @Query("SELECT m FROM OrganizationMember m WHERE m.organization.id = :orgId AND m.role.name = :roleName")
    List<OrganizationMember> findByOrganizationIdAndRoleName(UUID orgId, String roleName);
}
