package com.example.repository;

import com.example.entity.Lesson;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface LessonRepository extends JpaRepository<Lesson, UUID> {
    List<Lesson> findBySectionIdOrderByDisplayOrder(UUID sectionId);
    
    @Query("SELECT COALESCE(MAX(l.displayOrder), 0) FROM Lesson l WHERE l.section.id = :sectionId")
    int findMaxDisplayOrderBySectionId(UUID sectionId);
    
    @Query("SELECT l FROM Lesson l WHERE l.section.course.id = :courseId ORDER BY l.section.displayOrder, l.displayOrder")
    List<Lesson> findAllByCourseId(UUID courseId);
}
