package com.example.repository;

import com.example.entity.LegalPage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface LegalPageRepository extends JpaRepository<LegalPage, Long> {
    
    Optional<LegalPage> findByPageTypeAndIsActive(LegalPage.PageType pageType, Boolean isActive);
    
    Optional<LegalPage> findBySlugAndIsActive(String slug, Boolean isActive);
}
