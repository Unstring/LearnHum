package com.example.repository;

import com.example.entity.Enrollment;
import com.example.entity.Lesson;
import com.example.entity.LessonProgress;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface LessonProgressRepository extends JpaRepository<LessonProgress, UUID> {
    Optional<LessonProgress> findByEnrollmentAndLesson(Enrollment enrollment, Lesson lesson);
    List<LessonProgress> findByEnrollment(Enrollment enrollment);
    
    @Query("SELECT COUNT(lp) FROM LessonProgress lp WHERE lp.enrollment = :enrollment AND lp.completed = true")
    int countCompletedLessons(Enrollment enrollment);
}
