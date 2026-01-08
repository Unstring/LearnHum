package com.example.repository;

import com.example.entity.Organization;
import com.example.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface OrganizationRepository extends JpaRepository<Organization, UUID> {
    Optional<Organization> findBySlug(String slug);
    
    boolean existsBySlug(String slug);
    
    boolean existsByName(String name);
    
    List<Organization> findByOwner(User owner);
    
    @Query("SELECT o FROM Organization o JOIN o.members m WHERE m.user = :user AND m.status = 'ACTIVE'")
    List<Organization> findByMember(User user);
    
    @Query("SELECT o FROM Organization o WHERE o.active = true")
    Page<Organization> findAllActive(Pageable pageable);
    
    @Query("SELECT o FROM Organization o JOIN o.members m WHERE m.user.id = :userId AND m.status = 'ACTIVE'")
    List<Organization> findByUserId(UUID userId);
}
