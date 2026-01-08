package com.example.repository;

import com.example.entity.Course;
import com.example.entity.User;
import com.example.entity.enums.CourseStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface CourseRepository extends JpaRepository<Course, UUID>, JpaSpecificationExecutor<Course> {
    
    Optional<Course> findBySlug(String slug);
    Optional<Course> findBySlugAndDeletedFalse(String slug);
    Optional<Course> findByIdAndDeletedFalse(UUID id);
    
    boolean existsBySlug(String slug);
    
    Page<Course> findByStatus(CourseStatus status, Pageable pageable);
    Page<Course> findByStatusAndDeletedFalse(CourseStatus status, Pageable pageable);
    
    Page<Course> findByInstructor(User instructor, Pageable pageable);
    Page<Course> findByInstructorAndDeletedFalse(User instructor, Pageable pageable);
    
    Page<Course> findByCategoryId(UUID categoryId, Pageable pageable);
    Page<Course> findByCategoryIdAndDeletedFalse(UUID categoryId, Pageable pageable);
    
    @Query("SELECT c FROM Course c WHERE c.status = 'PUBLISHED' AND c.featured = true AND c.deleted = false")
    List<Course> findFeaturedCourses(Pageable pageable);
    
    @Query("SELECT c FROM Course c WHERE c.status = 'PUBLISHED' AND c.deleted = false ORDER BY c.totalEnrollments DESC")
    List<Course> findPopularCourses(Pageable pageable);
    
    @Query("SELECT c FROM Course c WHERE c.status = 'PUBLISHED' AND c.deleted = false AND " +
           "(LOWER(c.title) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.description) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<Course> searchCourses(String query, Pageable pageable);
}
