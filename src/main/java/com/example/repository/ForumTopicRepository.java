package com.example.repository;

import com.example.entity.ForumTopic;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ForumTopicRepository extends JpaRepository<ForumTopic, Long> {
    
    @Query("SELECT t FROM ForumTopic t WHERE t.deletedAt IS NULL")
    Page<ForumTopic> findAllActive(Pageable pageable);
    
    @Query("SELECT t FROM ForumTopic t WHERE t.deletedAt IS NULL AND t.slug = :slug")
    Optional<ForumTopic> findBySlugAndNotDeleted(@Param("slug") String slug);
    
    @Query("SELECT t FROM ForumTopic t WHERE t.deletedAt IS NULL AND t.category.id = :categoryId")
    Page<ForumTopic> findByCategoryAndNotDeleted(@Param("categoryId") Long categoryId, Pageable pageable);
    
    @Query("SELECT t FROM ForumTopic t WHERE t.deletedAt IS NULL AND " +
           "(LOWER(t.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(t.content) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<ForumTopic> searchTopics(@Param("query") String query, Pageable pageable);
    
    @Query("SELECT t FROM ForumTopic t WHERE t.deletedAt IS NULL AND t.isPinned = true")
    Page<ForumTopic> findPinnedTopics(Pageable pageable);
}
