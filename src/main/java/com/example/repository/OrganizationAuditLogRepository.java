package com.example.repository;

import com.example.entity.OrganizationAuditLog;
import com.example.entity.enums.AuditAction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Repository
public interface OrganizationAuditLogRepository extends JpaRepository<OrganizationAuditLog, UUID> {

    // Find all logs for an organization
    Page<OrganizationAuditLog> findByOrganizationIdOrderByCreatedAtDesc(UUID organizationId, Pageable pageable);

    // Find by actor within organization
    Page<OrganizationAuditLog> findByOrganizationIdAndActorIdOrderByCreatedAtDesc(
            UUID organizationId, UUID actorId, Pageable pageable);

    // Find by action within organization
    Page<OrganizationAuditLog> findByOrganizationIdAndActionOrderByCreatedAtDesc(
            UUID organizationId, AuditAction action, Pageable pageable);

    // Find by resource within organization
    Page<OrganizationAuditLog> findByOrganizationIdAndResourceTypeAndResourceIdOrderByCreatedAtDesc(
            UUID organizationId, String resourceType, UUID resourceId, Pageable pageable);

    // Find by date range within organization
    Page<OrganizationAuditLog> findByOrganizationIdAndCreatedAtBetweenOrderByCreatedAtDesc(
            UUID organizationId, LocalDateTime start, LocalDateTime end, Pageable pageable);

    // Complex search within organization
    @Query("SELECT a FROM OrganizationAuditLog a WHERE " +
           "a.organizationId = :organizationId AND " +
           "(:actorId IS NULL OR a.actorId = :actorId) AND " +
           "(:action IS NULL OR a.action = :action) AND " +
           "(:resourceType IS NULL OR a.resourceType = :resourceType) AND " +
           "(:startDate IS NULL OR a.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR a.createdAt <= :endDate) " +
           "ORDER BY a.createdAt DESC")
    Page<OrganizationAuditLog> search(
            UUID organizationId,
            UUID actorId,
            AuditAction action,
            String resourceType,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable);

    // Count by action in organization (for analytics)
    @Query("SELECT a.action, COUNT(a) FROM OrganizationAuditLog a " +
           "WHERE a.organizationId = :organizationId " +
           "AND a.createdAt >= :startDate AND a.createdAt <= :endDate " +
           "GROUP BY a.action")
    List<Object[]> countByActionInOrganization(UUID organizationId, LocalDateTime startDate, LocalDateTime endDate);

    // Activity by member
    @Query("SELECT a.actorId, a.actorName, COUNT(a) FROM OrganizationAuditLog a " +
           "WHERE a.organizationId = :organizationId " +
           "AND a.createdAt >= :startDate " +
           "GROUP BY a.actorId, a.actorName " +
           "ORDER BY COUNT(a) DESC")
    List<Object[]> getMemberActivityStats(UUID organizationId, LocalDateTime startDate);

    // Failed operations in organization
    Page<OrganizationAuditLog> findByOrganizationIdAndSuccessFalseOrderByCreatedAtDesc(
            UUID organizationId, Pageable pageable);

    // Cleanup old logs for organization
    @Modifying
    @Query("DELETE FROM OrganizationAuditLog a WHERE a.organizationId = :organizationId AND a.createdAt < :cutoffDate")
    int deleteOlderThanForOrganization(UUID organizationId, LocalDateTime cutoffDate);

    // Recent activity in organization
    List<OrganizationAuditLog> findTop20ByOrganizationIdOrderByCreatedAtDesc(UUID organizationId);

    // Resource history
    List<OrganizationAuditLog> findByOrganizationIdAndResourceTypeAndResourceIdOrderByCreatedAtDesc(
            UUID organizationId, String resourceType, UUID resourceId);
}
