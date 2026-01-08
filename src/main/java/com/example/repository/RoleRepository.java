package com.example.repository;

import com.example.entity.Organization;
import com.example.entity.Role;
import com.example.entity.enums.RoleType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface RoleRepository extends JpaRepository<Role, UUID> {
    Optional<Role> findByName(String name);
    
    @Query("SELECT r FROM Role r WHERE r.name = :name AND r.organization IS NULL AND r.type = 'SYSTEM'")
    Optional<Role> findSystemRoleByName(String name);
    
    @Query("SELECT r FROM Role r WHERE r.name = :name AND r.organization = :org")
    Optional<Role> findByNameAndOrganization(String name, Organization org);
    
    @Query("SELECT r FROM Role r WHERE r.name = :name AND r.organization.id = :orgId")
    Optional<Role> findByNameAndOrganizationId(String name, UUID orgId);
    
    boolean existsByName(String name);
    
    @Query("SELECT CASE WHEN COUNT(r) > 0 THEN true ELSE false END FROM Role r WHERE r.name = :name AND r.organization = :org")
    boolean existsByNameAndOrganization(String name, Organization org);
    
    List<Role> findByType(RoleType type);
    
    @Query("SELECT r FROM Role r WHERE r.type = 'SYSTEM' AND r.active = true ORDER BY r.priority DESC")
    List<Role> findAllSystemRoles();
    
    @Query("SELECT r FROM Role r WHERE r.organization = :org AND r.active = true ORDER BY r.priority DESC")
    List<Role> findByOrganization(Organization org);
    
    @Query("SELECT r FROM Role r WHERE r.organization.id = :orgId AND r.active = true ORDER BY r.priority DESC")
    List<Role> findByOrganizationId(UUID orgId);
    
    @Query("SELECT r FROM Role r WHERE (r.type = 'SYSTEM' OR r.organization = :org) AND r.active = true ORDER BY r.type, r.priority DESC")
    List<Role> findAvailableRolesForOrganization(Organization org);
}
