package com.example.controller;

import com.example.dto.career.CareerApplicationRequest;
import com.example.dto.career.CareerApplicationResponse;
import com.example.dto.common.ApiResponse;
import com.example.dto.common.PageResponse;
import com.example.service.CareerApplicationService;
import com.example.service.JobPostingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/careers")
@RequiredArgsConstructor
@Tag(name = "Career Applications", description = "Career application management APIs")
public class CareerApplicationController {
    
    private final CareerApplicationService applicationService;
    private final JobPostingService jobPostingService;
    
    @PostMapping("/apply")
    @Operation(summary = "Submit a career application (public)")
    public ResponseEntity<ApiResponse<CareerApplicationResponse>> submitApplication(
            @Valid @RequestBody CareerApplicationRequest request,
            @RequestParam(required = false) Long jobId
    ) {
        CareerApplicationResponse response = applicationService.submitApplication(request);
        
        // Increment job application count if jobId is provided
        if (jobId != null) {
            try {
                jobPostingService.incrementApplicationCount(jobId);
            } catch (Exception e) {
                // Log but don't fail the application
            }
        }
        
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(response));
    }
    
    @GetMapping("/applications")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Get all applications (admin only)")
    public ResponseEntity<ApiResponse<PageResponse<CareerApplicationResponse>>> getAllApplications(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDir
    ) {
        Sort sort = sortDir.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        PageResponse<CareerApplicationResponse> applications = applicationService.getAllApplications(pageable);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }
    
    @GetMapping("/applications/status/{status}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Get applications by status (admin only)")
    public ResponseEntity<ApiResponse<PageResponse<CareerApplicationResponse>>> getApplicationsByStatus(
            @PathVariable String status,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        PageResponse<CareerApplicationResponse> applications = applicationService.getApplicationsByStatus(status, pageable);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }
    
    @GetMapping("/applications/search")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Search applications (admin only)")
    public ResponseEntity<ApiResponse<PageResponse<CareerApplicationResponse>>> searchApplications(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        PageResponse<CareerApplicationResponse> applications = applicationService.searchApplications(q, pageable);
        return ResponseEntity.ok(ApiResponse.success(applications));
    }
    
    @GetMapping("/applications/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Get application by ID (admin only)")
    public ResponseEntity<ApiResponse<CareerApplicationResponse>> getApplicationById(@PathVariable Long id) {
        CareerApplicationResponse application = applicationService.getApplicationById(id);
        return ResponseEntity.ok(ApiResponse.success(application));
    }
    
    @PutMapping("/applications/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Update application status (admin only)")
    public ResponseEntity<ApiResponse<CareerApplicationResponse>> updateApplicationStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam(required = false) String notes
    ) {
        CareerApplicationResponse application = applicationService.updateApplicationStatus(id, status, notes);
        return ResponseEntity.ok(ApiResponse.success(application));
    }
    
    @DeleteMapping("/applications/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Operation(summary = "Delete application (super admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteApplication(@PathVariable Long id) {
        applicationService.deleteApplication(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
