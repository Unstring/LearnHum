package com.example.repository;

import com.example.entity.HelpCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HelpCategoryRepository extends JpaRepository<HelpCategory, Long> {
    
    @Query("SELECT c FROM HelpCategory c WHERE c.isActive = true ORDER BY c.displayOrder ASC")
    List<HelpCategory> findAllActive();
    
    @Query("SELECT c FROM HelpCategory c WHERE c.slug = :slug AND c.isActive = true")
    Optional<HelpCategory> findBySlugAndActive(@Param("slug") String slug);
}
