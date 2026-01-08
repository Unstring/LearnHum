package com.example.service;

import com.example.dto.common.PageResponse;
import com.example.dto.press.PressReleaseResponse;
import com.example.entity.PressRelease;
import com.example.repository.PressReleaseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PressReleaseService {
    
    private final PressReleaseRepository pressReleaseRepository;
    
    @Transactional(readOnly = true)
    public PageResponse<PressReleaseResponse> getAllPublished(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("asc") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        
        Page<PressRelease> pressPage = pressReleaseRepository.findByStatus(PressRelease.Status.PUBLISHED, pageable);
        return mapToPageResponse(pressPage);
    }
    
    @Transactional(readOnly = true)
    public PageResponse<PressReleaseResponse> getByCategory(String category, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("releaseDate").descending());
        Page<PressRelease> pressPage = pressReleaseRepository.findByStatusAndCategory(
                PressRelease.Status.PUBLISHED, category, pageable);
        return mapToPageResponse(pressPage);
    }
    
    @Transactional(readOnly = true)
    public PageResponse<PressReleaseResponse> search(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("releaseDate").descending());
        Page<PressRelease> pressPage = pressReleaseRepository.searchPublished(query, pageable);
        return mapToPageResponse(pressPage);
    }
    
    @Transactional(readOnly = true)
    public PressReleaseResponse getBySlug(String slug) {
        PressRelease press = pressReleaseRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Press release not found: " + slug));
        
        if (press.getStatus() != PressRelease.Status.PUBLISHED) {
            throw new RuntimeException("Press release not available");
        }
        
        return mapToResponse(press);
    }
    
    @Transactional
    public void incrementView(String slug) {
        PressRelease press = pressReleaseRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Press release not found"));
        press.setViewCount(press.getViewCount() + 1);
        pressReleaseRepository.save(press);
    }
    
    @Transactional(readOnly = true)
    public List<String> getAllCategories() {
        return pressReleaseRepository.findAllCategories();
    }
    
    private PageResponse<PressReleaseResponse> mapToPageResponse(Page<PressRelease> page) {
        List<PressReleaseResponse> content = page.getContent().stream()
                .map(this::mapToResponse)
                .toList();
        
        return PageResponse.<PressReleaseResponse>builder()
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
    
    public PressReleaseResponse mapToResponse(PressRelease press) {
        return PressReleaseResponse.builder()
                .id(press.getId())
                .title(press.getTitle())
                .slug(press.getSlug())
                .excerpt(press.getExcerpt())
                .content(press.getContent())
                .featuredImageUrl(press.getFeaturedImageUrl())
                .category(press.getCategory())
                .location(press.getLocation())
                .releaseDate(press.getReleaseDate())
                .status(press.getStatus().name())
                .viewCount(press.getViewCount())
                .contact(PressReleaseResponse.ContactInfo.builder()
                        .name(press.getContactName())
                        .email(press.getContactEmail())
                        .phone(press.getContactPhone())
                        .build())
                .metaTitle(press.getMetaTitle())
                .metaDescription(press.getMetaDescription())
                .createdAt(press.getCreatedAt())
                .updatedAt(press.getUpdatedAt())
                .build();
    }
}
