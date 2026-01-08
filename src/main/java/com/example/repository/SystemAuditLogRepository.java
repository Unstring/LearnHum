package com.example.repository;

import com.example.entity.SystemAuditLog;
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
public interface SystemAuditLogRepository extends JpaRepository<SystemAuditLog, UUID> {

    // Find by actor
    Page<SystemAuditLog> findByActorIdOrderByCreatedAtDesc(UUID actorId, Pageable pageable);

    // Find by action type
    Page<SystemAuditLog> findByActionOrderByCreatedAtDesc(AuditAction action, Pageable pageable);

    // Find by resource
    Page<SystemAuditLog> findByResourceTypeAndResourceIdOrderByCreatedAtDesc(
            String resourceType, UUID resourceId, Pageable pageable);

    // Find by date range
    Page<SystemAuditLog> findByCreatedAtBetweenOrderByCreatedAtDesc(
            LocalDateTime start, LocalDateTime end, Pageable pageable);

    // Complex search
    @Query("SELECT a FROM SystemAuditLog a WHERE " +
           "(:actorId IS NULL OR a.actorId = :actorId) AND " +
           "(:action IS NULL OR a.action = :action) AND " +
           "(:resourceType IS NULL OR a.resourceType = :resourceType) AND " +
           "(:startDate IS NULL OR a.createdAt >= :startDate) AND " +
           "(:endDate IS NULL OR a.createdAt <= :endDate) " +
           "ORDER BY a.createdAt DESC")
    Page<SystemAuditLog> search(
            UUID actorId,
            AuditAction action,
            String resourceType,
            LocalDateTime startDate,
            LocalDateTime endDate,
            Pageable pageable);

    // Count by action in date range (for analytics)
    @Query("SELECT a.action, COUNT(a) FROM SystemAuditLog a " +
           "WHERE a.createdAt >= :startDate AND a.createdAt <= :endDate " +
           "GROUP BY a.action")
    List<Object[]> countByActionInDateRange(LocalDateTime startDate, LocalDateTime endDate);

    // Failed operations
    Page<SystemAuditLog> findBySuccessFalseOrderByCreatedAtDesc(Pageable pageable);

    // Cleanup old logs (for scheduled job)
    @Modifying
    @Query("DELETE FROM SystemAuditLog a WHERE a.createdAt < :cutoffDate")
    int deleteOlderThan(LocalDateTime cutoffDate);

    // Recent activity by actor
    List<SystemAuditLog> findTop10ByActorIdOrderByCreatedAtDesc(UUID actorId);
}
