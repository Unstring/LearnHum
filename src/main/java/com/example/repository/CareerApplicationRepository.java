package com.example.repository;

import com.example.entity.CareerApplication;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CareerApplicationRepository extends JpaRepository<CareerApplication, Long> {
    
    @Query("SELECT c FROM CareerApplication c WHERE c.deletedAt IS NULL ORDER BY c.createdAt DESC")
    Page<CareerApplication> findAllActive(Pageable pageable);
    
    @Query("SELECT c FROM CareerApplication c WHERE c.deletedAt IS NULL AND c.status = :status ORDER BY c.createdAt DESC")
    Page<CareerApplication> findByStatus(String status, Pageable pageable);
    
    Optional<CareerApplication> findByIdAndDeletedAtIsNull(Long id);
    
    @Query("SELECT c FROM CareerApplication c WHERE c.deletedAt IS NULL AND " +
           "(LOWER(c.fullName) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.email) LIKE LOWER(CONCAT('%', :query, '%')) OR " +
           "LOWER(c.currentRole) LIKE LOWER(CONCAT('%', :query, '%')))")
    Page<CareerApplication> searchApplications(String query, Pageable pageable);
}
