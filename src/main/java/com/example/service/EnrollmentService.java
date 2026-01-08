package com.example.service;

import com.example.dto.common.ApiResponse;
import com.example.dto.enrollment.EnrollmentResponse;
import com.example.dto.enrollment.LessonProgressRequest;
import com.example.entity.*;
import com.example.entity.enums.EnrollmentStatus;
import com.example.entity.enums.PricingType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.*;
import com.example.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class EnrollmentService {

    private final EnrollmentRepository enrollmentRepository;
    private final CourseRepository courseRepository;
    private final UserRepository userRepository;
    private final SubscriptionRepository subscriptionRepository;
    private final LessonProgressRepository lessonProgressRepository;
    private final LessonRepository lessonRepository;

    @Transactional(readOnly = true)
    public ApiResponse<List<EnrollmentResponse>> listUserEnrollments(UserPrincipal principal, Pageable pageable) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        Page<Enrollment> page = enrollmentRepository.findByUser(user, pageable);
        List<EnrollmentResponse> enrollments = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return ApiResponse.<EnrollmentResponse>list(enrollments, page);
    }

    @Transactional(readOnly = true)
    public EnrollmentResponse getEnrollment(UUID enrollmentId, UserPrincipal principal) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", "id", enrollmentId));

        if (!enrollment.getUser().getId().equals(principal.getId())) {
            throw new AccessDeniedException("You don't have access to this enrollment");
        }

        return mapToResponse(enrollment);
    }

    @Transactional
    public EnrollmentResponse enrollInCourse(UUID courseId, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        if (enrollmentRepository.existsByUserAndCourse(user, course)) {
            throw new BadRequestException("Already enrolled in this course");
        }

        if (course.getPricingType() == PricingType.SUBSCRIPTION_ONLY) {
            subscriptionRepository.findActiveSubscription(user, LocalDateTime.now())
                    .orElseThrow(() -> new BadRequestException("Active subscription required for this course"));
        }

        Enrollment enrollment = Enrollment.builder()
                .user(user)
                .course(course)
                .status(EnrollmentStatus.ACTIVE)
                .enrolledAt(LocalDateTime.now())
                .progressPercentage(0.0)
                .build();

        enrollment = enrollmentRepository.save(enrollment);

        course.setTotalEnrollments(course.getTotalEnrollments() + 1);
        courseRepository.save(course);

        log.info("User {} enrolled in course {}", user.getEmail(), course.getSlug());

        return mapToResponse(enrollment);
    }

    @Transactional
    public void updateLessonProgress(UUID enrollmentId, LessonProgressRequest request, UserPrincipal principal) {
        Enrollment enrollment = enrollmentRepository.findById(enrollmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Enrollment", "id", enrollmentId));

        if (!enrollment.getUser().getId().equals(principal.getId())) {
            throw new AccessDeniedException("You don't have access to this enrollment");
        }

        Lesson lesson = lessonRepository.findById(request.getLessonId())
                .orElseThrow(() -> new ResourceNotFoundException("Lesson", "id", request.getLessonId()));

        LessonProgress progress = lessonProgressRepository
                .findByEnrollmentAndLesson(enrollment, lesson)
                .orElse(LessonProgress.builder()
                        .enrollment(enrollment)
                        .lesson(lesson)
                        .build());

        progress.setCompleted(request.isCompleted());
        if (request.isCompleted()) {
            progress.setCompletedAt(LocalDateTime.now());
        }
        if (request.getWatchedSeconds() != null) {
            progress.setWatchedSeconds(request.getWatchedSeconds());
            progress.setLastPosition(request.getWatchedSeconds());
        }

        lessonProgressRepository.save(progress);
        updateEnrollmentProgress(enrollment);
    }

    private void updateEnrollmentProgress(Enrollment enrollment) {
        int totalLessons = enrollment.getCourse().getSections().stream()
                .mapToInt(s -> s.getLessons().size())
                .sum();

        if (totalLessons == 0) return;

        int completedLessons = lessonProgressRepository.countCompletedLessons(enrollment);
        double progress = (completedLessons * 100.0) / totalLessons;

        enrollment.setProgressPercentage(progress);

        if (progress >= 100) {
            enrollment.setStatus(EnrollmentStatus.COMPLETED);
            enrollment.setCompletedAt(LocalDateTime.now());
        }

        enrollmentRepository.save(enrollment);
    }

    @Transactional(readOnly = true)
    public boolean hasAccess(UUID courseId, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        if (course.getInstructor().getId().equals(user.getId())) {
            return true;
        }

        if (course.getPricingType() == PricingType.FREE) {
            return true;
        }

        return enrollmentRepository.existsByUserAndCourse(user, course);
    }

    private EnrollmentResponse mapToResponse(Enrollment enrollment) {
        return EnrollmentResponse.builder()
                .id(enrollment.getId())
                .courseId(enrollment.getCourse().getId())
                .courseTitle(enrollment.getCourse().getTitle())
                .courseThumbnail(enrollment.getCourse().getThumbnailUrl())
                .status(enrollment.getStatus())
                .progressPercentage(enrollment.getProgressPercentage())
                .enrolledAt(enrollment.getEnrolledAt())
                .completedAt(enrollment.getCompletedAt())
                .expiresAt(enrollment.getExpiresAt())
                .build();
    }
}
