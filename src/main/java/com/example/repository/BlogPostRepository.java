package com.example.repository;

import com.example.entity.BlogPost;
import com.example.entity.enums.BlogStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BlogPostRepository extends JpaRepository<BlogPost, Long> {
    
    Optional<BlogPost> findBySlugAndDeletedAtIsNull(String slug);
    
    Page<BlogPost> findByStatusAndDeletedAtIsNull(BlogStatus status, Pageable pageable);
    
    Page<BlogPost> findByDeletedAtIsNull(Pageable pageable);
    
    @Query("SELECT b FROM BlogPost b WHERE b.status = :status AND b.deletedAt IS NULL " +
           "AND (LOWER(b.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(b.excerpt) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<BlogPost> searchPublishedPosts(@Param("status") BlogStatus status, 
                                        @Param("search") String search, 
                                        Pageable pageable);
    
    @Query("SELECT b FROM BlogPost b WHERE b.status = :status AND b.deletedAt IS NULL " +
           "AND :tag MEMBER OF b.tags")
    Page<BlogPost> findByStatusAndTag(@Param("status") BlogStatus status, 
                                      @Param("tag") String tag, 
                                      Pageable pageable);
    
    @Query("SELECT b FROM BlogPost b WHERE b.status = 'PUBLISHED' AND b.isFeatured = true " +
           "AND b.deletedAt IS NULL ORDER BY b.publishedAt DESC")
    List<BlogPost> findFeaturedPosts(Pageable pageable);
    
    @Query("SELECT DISTINCT tag FROM BlogPost b JOIN b.tags tag WHERE b.status = 'PUBLISHED' " +
           "AND b.deletedAt IS NULL")
    List<String> findAllPublishedTags();
}
