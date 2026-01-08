package com.example.repository;

import com.example.entity.ForumCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ForumCategoryRepository extends JpaRepository<ForumCategory, Long> {
    
    @Query("SELECT c FROM ForumCategory c WHERE c.isActive = true ORDER BY c.displayOrder ASC")
    List<ForumCategory> findAllActive();
    
    @Query("SELECT c FROM ForumCategory c WHERE c.slug = :slug AND c.isActive = true")
    Optional<ForumCategory> findBySlugAndActive(@Param("slug") String slug);
}
