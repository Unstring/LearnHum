package com.example.repository;

import com.example.entity.Course;
import com.example.entity.Enrollment;
import com.example.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, UUID> {
    Optional<Enrollment> findByUserAndCourse(User user, Course course);
    boolean existsByUserAndCourse(User user, Course course);
    Page<Enrollment> findByUser(User user, Pageable pageable);
    Page<Enrollment> findByCourse(Course course, Pageable pageable);
}
