package com.example.repository;

import com.example.entity.PressRelease;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PressReleaseRepository extends JpaRepository<PressRelease, Long> {
    
    Optional<PressRelease> findBySlug(String slug);
    
    Page<PressRelease> findByStatus(PressRelease.Status status, Pageable pageable);
    
    Page<PressRelease> findByStatusAndCategory(PressRelease.Status status, String category, Pageable pageable);
    
    @Query("SELECT DISTINCT pr.category FROM PressRelease pr WHERE pr.status = 'PUBLISHED'")
    List<String> findAllCategories();
    
    @Query("SELECT pr FROM PressRelease pr WHERE pr.status = 'PUBLISHED' AND " +
           "(LOWER(pr.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(pr.excerpt) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(pr.content) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<PressRelease> searchPublished(String query, Pageable pageable);
}
