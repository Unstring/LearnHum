package com.example.service;

import com.example.dto.legal.LegalPageResponse;
import com.example.entity.LegalPage;
import com.example.repository.LegalPageRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LegalPageService {
    
    private final LegalPageRepository legalPageRepository;
    
    public LegalPageResponse getByPageType(LegalPage.PageType pageType) {
        LegalPage page = legalPageRepository.findByPageTypeAndIsActive(pageType, true)
                .orElseThrow(() -> new RuntimeException("Legal page not found: " + pageType));
        return mapToResponse(page);
    }
    
    public LegalPageResponse getBySlug(String slug) {
        LegalPage page = legalPageRepository.findBySlugAndIsActive(slug, true)
                .orElseThrow(() -> new RuntimeException("Legal page not found: " + slug));
        return mapToResponse(page);
    }
    
    private LegalPageResponse mapToResponse(LegalPage page) {
        return LegalPageResponse.builder()
                .id(page.getId())
                .pageType(page.getPageType().name())
                .title(page.getTitle())
                .slug(page.getSlug())
                .content(page.getContent())
                .version(page.getVersion())
                .effectiveDate(page.getEffectiveDate())
                .lastReviewedDate(page.getLastReviewedDate())
                .metaTitle(page.getMetaTitle())
                .metaDescription(page.getMetaDescription())
                .updatedAt(page.getUpdatedAt())
                .build();
    }
}
