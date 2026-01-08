package com.example.repository;

import com.example.entity.Documentation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DocumentationRepository extends JpaRepository<Documentation, Long> {
    
    @Query("SELECT d FROM Documentation d WHERE d.deletedAt IS NULL AND d.isPublished = true ORDER BY d.displayOrder ASC")
    List<Documentation> findAllPublished();
    
    Optional<Documentation> findBySectionKeyAndDeletedAtIsNull(String sectionKey);
}
