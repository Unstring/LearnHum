package com.example.controller;

import com.example.dto.common.ApiResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/v1/status")
@RequiredArgsConstructor
public class StatusController {
    
    private final JdbcTemplate jdbcTemplate;
    private static final LocalDateTime START_TIME = LocalDateTime.now();
    
    @GetMapping
    public ResponseEntity<ApiResponse<SystemStatusResponse>> getSystemStatus() {
        List<ServiceStatus> services = new ArrayList<>();
        
        // Check Database
        services.add(checkDatabase());
        
        // Check API
        services.add(ServiceStatus.builder()
                .name("API Server")
                .status("operational")
                .responseTime(5L)
                .uptime(calculateUptime())
                .lastChecked(LocalDateTime.now())
                .build());
        
        // Overall status
        boolean allOperational = services.stream()
                .allMatch(s -> "operational".equals(s.getStatus()));
        
        SystemStatusResponse response = SystemStatusResponse.builder()
                .overallStatus(allOperational ? "operational" : "degraded")
                .services(services)
                .lastUpdated(LocalDateTime.now())
                .uptime(calculateUptime())
                .build();
        
        return ResponseEntity.ok(ApiResponse.success(response));
    }
    
    private ServiceStatus checkDatabase() {
        try {
            long startTime = System.currentTimeMillis();
            jdbcTemplate.queryForObject("SELECT 1", Integer.class);
            long responseTime = System.currentTimeMillis() - startTime;
            
            return ServiceStatus.builder()
                    .name("Database")
                    .status("operational")
                    .responseTime(responseTime)
                    .uptime(calculateUptime())
                    .lastChecked(LocalDateTime.now())
                    .build();
        } catch (Exception e) {
            return ServiceStatus.builder()
                    .name("Database")
                    .status("down")
                    .responseTime(0L)
                    .uptime(calculateUptime())
                    .lastChecked(LocalDateTime.now())
                    .message(e.getMessage())
                    .build();
        }
    }
    
    private String calculateUptime() {
        long seconds = java.time.Duration.between(START_TIME, LocalDateTime.now()).getSeconds();
        long days = seconds / 86400;
        long hours = (seconds % 86400) / 3600;
        long minutes = (seconds % 3600) / 60;
        
        if (days > 0) {
            return String.format("%dd %dh %dm", days, hours, minutes);
        } else if (hours > 0) {
            return String.format("%dh %dm", hours, minutes);
        } else {
            return String.format("%dm", minutes);
        }
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class SystemStatusResponse {
        private String overallStatus;
        private List<ServiceStatus> services;
        private LocalDateTime lastUpdated;
        private String uptime;
    }
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ServiceStatus {
        private String name;
        private String status;
        private Long responseTime;
        private String uptime;
        private LocalDateTime lastChecked;
        private String message;
    }
}
