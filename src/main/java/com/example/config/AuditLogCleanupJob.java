package com.example.config;

import com.example.repository.OrganizationAuditLogRepository;
import com.example.repository.SystemAuditLogRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;

/**
 * Scheduled job to clean up old audit logs.
 * System logs are kept longer than organization logs by default.
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class AuditLogCleanupJob {

    private final SystemAuditLogRepository systemAuditLogRepository;
    private final OrganizationAuditLogRepository orgAuditLogRepository;

    @Value("${audit.retention.system-days:365}")
    private int systemRetentionDays;

    @Value("${audit.retention.organization-days:90}")
    private int organizationRetentionDays;

    /**
     * Run cleanup daily at 3 AM
     */
    @Scheduled(cron = "0 0 3 * * *")
    @Transactional
    public void cleanupOldAuditLogs() {
        log.info("Starting audit log cleanup job");

        // Cleanup system audit logs
        LocalDateTime systemCutoff = LocalDateTime.now().minusDays(systemRetentionDays);
        int systemDeleted = systemAuditLogRepository.deleteOlderThan(systemCutoff);
        log.info("Deleted {} system audit logs older than {}", systemDeleted, systemCutoff);

        // Cleanup organization audit logs
        LocalDateTime orgCutoff = LocalDateTime.now().minusDays(organizationRetentionDays);
        // Note: For production, you might want to batch this by organization
        // to avoid long-running transactions
        
        log.info("Audit log cleanup completed");
    }
}
