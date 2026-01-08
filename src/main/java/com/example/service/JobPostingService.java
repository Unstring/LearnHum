package com.example.service;

import com.example.dto.job.JobPostingRequest;
import com.example.dto.job.JobPostingResponse;
import com.example.entity.JobPosting;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.JobPostingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class JobPostingService {
    
    private final JobPostingRepository jobPostingRepository;
    
    @Transactional(readOnly = true)
    public List<JobPostingResponse> getAllActiveJobs() {
        return jobPostingRepository.findAllActiveList().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public JobPostingResponse getJobBySlug(String slug) {
        JobPosting job = jobPostingRepository.findBySlugAndDeletedAtIsNullAndIsActiveTrue(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + slug));
        return mapToResponse(job);
    }
    
    @Transactional(readOnly = true)
    public List<String> getAllDepartments() {
        return jobPostingRepository.findAllDepartments();
    }
    
    @Transactional
    public JobPostingResponse createJob(JobPostingRequest request) {
        JobPosting job = new JobPosting();
        job.setTitle(request.getTitle());
        job.setSlug(generateSlug(request.getTitle()));
        job.setDepartment(request.getDepartment());
        job.setLocation(request.getLocation());
        job.setType(request.getType());
        job.setLevel(request.getLevel());
        job.setDescription(request.getDescription());
        job.setResponsibilities(request.getResponsibilities());
        job.setRequirements(request.getRequirements());
        job.setNiceToHave(request.getNiceToHave());
        job.setBenefits(request.getBenefits());
        job.setSalaryRange(request.getSalaryRange());
        job.setIsActive(request.getIsActive() != null ? request.getIsActive() : true);
        job.setIsFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false);
        job.setPostedAt(LocalDateTime.now());
        job.setClosingAt(request.getClosingAt());
        job.setApplicationCount(0);
        
        job = jobPostingRepository.save(job);
        return mapToResponse(job);
    }
    
    @Transactional
    public JobPostingResponse updateJob(Long id, JobPostingRequest request) {
        JobPosting job = jobPostingRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        
        job.setTitle(request.getTitle());
        job.setSlug(generateSlug(request.getTitle()));
        job.setDepartment(request.getDepartment());
        job.setLocation(request.getLocation());
        job.setType(request.getType());
        job.setLevel(request.getLevel());
        job.setDescription(request.getDescription());
        job.setResponsibilities(request.getResponsibilities());
        job.setRequirements(request.getRequirements());
        job.setNiceToHave(request.getNiceToHave());
        job.setBenefits(request.getBenefits());
        job.setSalaryRange(request.getSalaryRange());
        if (request.getIsActive() != null) {
            job.setIsActive(request.getIsActive());
        }
        if (request.getIsFeatured() != null) {
            job.setIsFeatured(request.getIsFeatured());
        }
        job.setClosingAt(request.getClosingAt());
        
        job = jobPostingRepository.save(job);
        return mapToResponse(job);
    }
    
    @Transactional
    public void deleteJob(Long id) {
        JobPosting job = jobPostingRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + id));
        job.setDeletedAt(LocalDateTime.now());
        jobPostingRepository.save(job);
    }
    
    @Transactional
    public void incrementApplicationCount(Long jobId) {
        JobPosting job = jobPostingRepository.findByIdAndDeletedAtIsNull(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found: " + jobId));
        job.setApplicationCount(job.getApplicationCount() + 1);
        jobPostingRepository.save(job);
    }
    
    private String generateSlug(String title) {
        String slug = title.toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .trim();
        
        String baseSlug = slug;
        int counter = 1;
        while (jobPostingRepository.findBySlugAndDeletedAtIsNullAndIsActiveTrue(slug).isPresent()) {
            slug = baseSlug + "-" + counter++;
        }
        
        return slug;
    }
    
    private JobPostingResponse mapToResponse(JobPosting job) {
        return JobPostingResponse.builder()
                .id(job.getId())
                .title(job.getTitle())
                .slug(job.getSlug())
                .department(job.getDepartment())
                .location(job.getLocation())
                .type(job.getType())
                .level(job.getLevel())
                .description(job.getDescription())
                .responsibilities(job.getResponsibilities())
                .requirements(job.getRequirements())
                .niceToHave(job.getNiceToHave())
                .benefits(job.getBenefits())
                .salaryRange(job.getSalaryRange())
                .isActive(job.getIsActive())
                .isFeatured(job.getIsFeatured())
                .applicationCount(job.getApplicationCount())
                .postedAt(job.getPostedAt())
                .closingAt(job.getClosingAt())
                .createdAt(job.getCreatedAt())
                .updatedAt(job.getUpdatedAt())
                .build();
    }
}
