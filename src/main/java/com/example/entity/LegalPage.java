package com.example.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "legal_pages")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LegalPage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false, unique = true)
    @Enumerated(EnumType.STRING)
    private PageType pageType;
    
    @Column(nullable = false)
    private String title;
    
    @Column(nullable = false, unique = true)
    private String slug;
    
    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;
    
    @Column(nullable = false)
    private String version; // e.g., "1.0", "2.0"
    
    @Column(nullable = false)
    private LocalDateTime effectiveDate;
    
    private LocalDateTime lastReviewedDate;
    
    @Column(nullable = false)
    private Boolean isActive = true;
    
    @Column(length = 200)
    private String metaTitle;
    
    @Column(length = 500)
    private String metaDescription;
    
    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @UpdateTimestamp
    @Column(nullable = false)
    private LocalDateTime updatedAt;
    
    public enum PageType {
        TERMS_OF_SERVICE,
        PRIVACY_POLICY,
        COOKIE_POLICY,
        REFUND_POLICY,
        ACCESSIBILITY_STATEMENT
    }
}
