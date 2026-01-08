package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.job.JobPostingRequest;
import com.example.dto.job.JobPostingResponse;
import com.example.service.JobPostingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/jobs")
@RequiredArgsConstructor
@Tag(name = "Job Postings", description = "Job posting management APIs")
public class JobPostingController {
    
    private final JobPostingService jobPostingService;
    
    @GetMapping
    @Operation(summary = "Get all active job postings (public)")
    public ResponseEntity<ApiResponse<List<JobPostingResponse>>> getAllJobs() {
        List<JobPostingResponse> jobs = jobPostingService.getAllActiveJobs();
        return ResponseEntity.ok(ApiResponse.success(jobs));
    }
    
    @GetMapping("/{slug}")
    @Operation(summary = "Get job posting by slug (public)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> getJobBySlug(@PathVariable String slug) {
        JobPostingResponse job = jobPostingService.getJobBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(job));
    }
    
    @GetMapping("/departments")
    @Operation(summary = "Get all departments (public)")
    public ResponseEntity<ApiResponse<List<String>>> getAllDepartments() {
        List<String> departments = jobPostingService.getAllDepartments();
        return ResponseEntity.ok(ApiResponse.success(departments));
    }
    
    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Create job posting (admin only)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> createJob(@Valid @RequestBody JobPostingRequest request) {
        JobPostingResponse job = jobPostingService.createJob(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(job));
    }
    
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'SUPER_ADMIN')")
    @Operation(summary = "Update job posting (admin only)")
    public ResponseEntity<ApiResponse<JobPostingResponse>> updateJob(
            @PathVariable Long id,
            @Valid @RequestBody JobPostingRequest request
    ) {
        JobPostingResponse job = jobPostingService.updateJob(id, request);
        return ResponseEntity.ok(ApiResponse.success(job));
    }
    
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    @Operation(summary = "Delete job posting (super admin only)")
    public ResponseEntity<ApiResponse<Void>> deleteJob(@PathVariable Long id) {
        jobPostingService.deleteJob(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
