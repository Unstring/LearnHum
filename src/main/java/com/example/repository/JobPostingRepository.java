package com.example.repository;

import com.example.entity.JobPosting;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface JobPostingRepository extends JpaRepository<JobPosting, Long> {
    
    @Query("SELECT j FROM JobPosting j WHERE j.deletedAt IS NULL AND j.isActive = true ORDER BY j.isFeatured DESC, j.postedAt DESC")
    Page<JobPosting> findAllActive(Pageable pageable);
    
    @Query("SELECT j FROM JobPosting j WHERE j.deletedAt IS NULL AND j.isActive = true ORDER BY j.isFeatured DESC, j.postedAt DESC")
    List<JobPosting> findAllActiveList();
    
    Optional<JobPosting> findBySlugAndDeletedAtIsNullAndIsActiveTrue(String slug);
    
    Optional<JobPosting> findByIdAndDeletedAtIsNull(Long id);
    
    @Query("SELECT j FROM JobPosting j WHERE j.deletedAt IS NULL AND j.isActive = true AND j.department = :department ORDER BY j.postedAt DESC")
    List<JobPosting> findByDepartment(String department, Pageable pageable);
    
    @Query("SELECT DISTINCT j.department FROM JobPosting j WHERE j.deletedAt IS NULL AND j.isActive = true ORDER BY j.department")
    List<String> findAllDepartments();
}
