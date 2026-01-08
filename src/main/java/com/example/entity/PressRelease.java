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
@Table(name = "press_releases")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PressRelease {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    @Column(nullable = false, unique = true)
    private String slug;
    
    @Column(length = 500)
    private String excerpt;
    
    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;
    
    private String featuredImageUrl;
    
    @Column(nullable = false)
    private String category; // "Product Launch", "Partnership", "Company News", "Award", "Event"
    
    private String location; // e.g., "San Francisco, CA"
    
    @Column(nullable = false)
    private LocalDateTime releaseDate;
    
    @Column(nullable = false)
    @Enumerated(EnumType.STRING)
    private Status status = Status.DRAFT;
    
    private Integer viewCount = 0;
    
    @Column(length = 500)
    private String contactName;
    
    private String contactEmail;
    
    private String contactPhone;
    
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
    
    public enum Status {
        DRAFT, PUBLISHED, ARCHIVED
    }
}
