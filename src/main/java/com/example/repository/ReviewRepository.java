package com.example.repository;

import com.example.entity.Course;
import com.example.entity.Review;
import com.example.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReviewRepository extends JpaRepository<Review, UUID> {
    Optional<Review> findByUserAndCourse(User user, Course course);
    Page<Review> findByCourseAndApprovedTrue(Course course, Pageable pageable);
    
    @Query("SELECT AVG(r.rating) FROM Review r WHERE r.course = :course AND r.approved = true")
    Double calculateAverageRating(Course course);
    
    @Query("SELECT COUNT(r) FROM Review r WHERE r.course = :course AND r.approved = true")
    Integer countApprovedReviews(Course course);
}
