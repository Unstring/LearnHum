package com.example.repository;

import com.example.entity.HelpArticle;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface HelpArticleRepository extends JpaRepository<HelpArticle, Long> {
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.isPublished = true")
    Page<HelpArticle> findAllPublished(Pageable pageable);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.slug = :slug AND a.isPublished = true")
    Optional<HelpArticle> findBySlugAndPublished(@Param("slug") String slug);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.category.id = :categoryId AND a.isPublished = true")
    Page<HelpArticle> findByCategoryAndPublished(@Param("categoryId") Long categoryId, Pageable pageable);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.isPublished = true AND " +
           "(LOWER(a.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(a.content) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<HelpArticle> searchPublishedArticles(@Param("query") String query, Pageable pageable);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.isPublished = true AND a.isFeatured = true")
    List<HelpArticle> findFeaturedArticles(Pageable pageable);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL")
    Page<HelpArticle> findAllForAdmin(Pageable pageable);
    
    @Query("SELECT a FROM HelpArticle a WHERE a.deletedAt IS NULL AND a.slug = :slug")
    Optional<HelpArticle> findBySlugForAdmin(@Param("slug") String slug);
}
