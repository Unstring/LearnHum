package com.example.repository;

import com.example.entity.Section;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SectionRepository extends JpaRepository<Section, UUID> {
    List<Section> findByCourseIdOrderByDisplayOrder(UUID courseId);
    
    @Query("SELECT COALESCE(MAX(s.displayOrder), 0) FROM Section s WHERE s.course.id = :courseId")
    int findMaxDisplayOrderByCourseId(UUID courseId);
}
