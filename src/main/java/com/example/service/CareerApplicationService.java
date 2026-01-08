package com.example.service;

import com.example.dto.career.CareerApplicationRequest;
import com.example.dto.career.CareerApplicationResponse;
import com.example.dto.common.PageResponse;
import com.example.entity.CareerApplication;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.CareerApplicationRepository;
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
public class CareerApplicationService {
    
    private final CareerApplicationRepository applicationRepository;
    
    @Transactional
    public CareerApplicationResponse submitApplication(CareerApplicationRequest request) {
        CareerApplication application = new CareerApplication();
        application.setFullName(request.getFullName());
        application.setEmail(request.getEmail());
        application.setPhone(request.getPhone());
        application.setLocation(request.getLocation());
        application.setLinkedinUrl(request.getLinkedinUrl());
        application.setPortfolioUrl(request.getPortfolioUrl());
        application.setGithubUrl(request.getGithubUrl());
        application.setResumeUrl(request.getResumeUrl());
        application.setCustomUrls(request.getCustomUrls());
        application.setYearsOfExperience(request.getYearsOfExperience());
        application.setCurrentRole(request.getCurrentRole());
        application.setCurrentCompany(request.getCurrentCompany());
        application.setSkills(request.getSkills());
        application.setCoverLetter(request.getCoverLetter());
        application.setStatus("PENDING");
        
        application = applicationRepository.save(application);
        return mapToResponse(application);
    }
    
    @Transactional(readOnly = true)
    public PageResponse<CareerApplicationResponse> getAllApplications(Pageable pageable) {
        Page<CareerApplication> applications = applicationRepository.findAllActive(pageable);
        return mapToPageResponse(applications);
    }
    
    @Transactional(readOnly = true)
    public PageResponse<CareerApplicationResponse> getApplicationsByStatus(String status, Pageable pageable) {
        Page<CareerApplication> applications = applicationRepository.findByStatus(status, pageable);
        return mapToPageResponse(applications);
    }
    
    @Transactional(readOnly = true)
    public PageResponse<CareerApplicationResponse> searchApplications(String query, Pageable pageable) {
        Page<CareerApplication> applications = applicationRepository.searchApplications(query, pageable);
        return mapToPageResponse(applications);
    }
    
    @Transactional(readOnly = true)
    public CareerApplicationResponse getApplicationById(Long id) {
        CareerApplication application = applicationRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        return mapToResponse(application);
    }
    
    @Transactional
    public CareerApplicationResponse updateApplicationStatus(Long id, String status, String notes) {
        CareerApplication application = applicationRepository.findByIdAndDeletedAtIsNull(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        
        application.setStatus(status);
        if (notes != null) {
            application.setNotes(notes);
        }
        
        application = applicationRepository.save(application);
        return mapToResponse(application);
    }
    
    @Transactional
    public void deleteApplication(Long id) {
        CareerApplication application = applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
        application.setDeletedAt(LocalDateTime.now());
        applicationRepository.save(application);
    }
    
    private CareerApplicationResponse mapToResponse(CareerApplication application) {
        return CareerApplicationResponse.builder()
                .id(application.getId())
                .fullName(application.getFullName())
                .email(application.getEmail())
                .phone(application.getPhone())
                .location(application.getLocation())
                .linkedinUrl(application.getLinkedinUrl())
                .portfolioUrl(application.getPortfolioUrl())
                .githubUrl(application.getGithubUrl())
                .resumeUrl(application.getResumeUrl())
                .customUrls(application.getCustomUrls())
                .yearsOfExperience(application.getYearsOfExperience())
                .currentRole(application.getCurrentRole())
                .currentCompany(application.getCurrentCompany())
                .skills(application.getSkills())
                .coverLetter(application.getCoverLetter())
                .status(application.getStatus())
                .notes(application.getNotes())
                .createdAt(application.getCreatedAt())
                .updatedAt(application.getUpdatedAt())
                .build();
    }
    
    private PageResponse<CareerApplicationResponse> mapToPageResponse(Page<CareerApplication> page) {
        List<CareerApplicationResponse> content = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        
        return PageResponse.<CareerApplicationResponse>builder()
                .data(content)
                .meta(PageResponse.Meta.builder()
                        .pagination(PageResponse.Pagination.builder()
                                .page(page.getNumber())
                                .size(page.getSize())
                                .totalElements(page.getTotalElements())
                                .totalPages(page.getTotalPages())
                                .hasNext(page.hasNext())
                                .hasPrevious(page.hasPrevious())
                                .build())
                        .build())
                .build();
    }
}
