package com.example.service;

import com.example.dto.docs.DocumentationResponse;
import com.example.entity.Documentation;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.DocumentationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DocumentationService {
    
    private final DocumentationRepository documentationRepository;
    
    @Transactional(readOnly = true)
    public List<DocumentationResponse> getAllPublished() {
        return documentationRepository.findAllPublished().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional(readOnly = true)
    public DocumentationResponse getBySectionKey(String sectionKey) {
        Documentation doc = documentationRepository.findBySectionKeyAndDeletedAtIsNull(sectionKey)
                .orElseThrow(() -> new ResourceNotFoundException("Documentation not found: " + sectionKey));
        return mapToResponse(doc);
    }
    
    private DocumentationResponse mapToResponse(Documentation doc) {
        return DocumentationResponse.builder()
                .id(doc.getId())
                .title(doc.getTitle())
                .sectionKey(doc.getSectionKey())
                .content(doc.getContent())
                .icon(doc.getIcon())
                .displayOrder(doc.getDisplayOrder())
                .isPublished(doc.getIsPublished())
                .createdAt(doc.getCreatedAt())
                .updatedAt(doc.getUpdatedAt())
                .build();
    }
}
