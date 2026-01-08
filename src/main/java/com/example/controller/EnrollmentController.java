package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.enrollment.EnrollmentResponse;
import com.example.dto.enrollment.LessonProgressRequest;
import com.example.security.UserPrincipal;
import com.example.service.EnrollmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/enrollments")
@RequiredArgsConstructor
@Tag(name = "Enrollments", description = "Course enrollment endpoints")
public class EnrollmentController {

    private final EnrollmentService enrollmentService;

    // ==================== LIST ====================
    @GetMapping("/list")
    @Operation(summary = "List my enrollments")
    public ResponseEntity<ApiResponse<List<EnrollmentResponse>>> list(
            @AuthenticationPrincipal UserPrincipal principal,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(enrollmentService.listUserEnrollments(principal, pageable));
    }

    // ==================== FETCH ====================
    @GetMapping("/fetch/{id}")
    @Operation(summary = "Fetch enrollment by ID")
    public ResponseEntity<ApiResponse<EnrollmentResponse>> fetch(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserPrincipal principal) {
        EnrollmentResponse response = enrollmentService.getEnrollment(id, principal);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    // ==================== CREATE (Enroll) ====================
    @PostMapping("/create/{courseId}")
    @Operation(summary = "Enroll in a course")
    public ResponseEntity<ApiResponse<EnrollmentResponse>> create(
            @PathVariable UUID courseId,
            @AuthenticationPrincipal UserPrincipal principal) {
        EnrollmentResponse response = enrollmentService.enrollInCourse(courseId, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(response, "Enrolled successfully"));
    }

    // ==================== UPDATE (Progress) ====================
    @PutMapping("/update/{enrollmentId}/progress")
    @Operation(summary = "Update lesson progress")
    public ResponseEntity<ApiResponse<Void>> updateProgress(
            @PathVariable UUID enrollmentId,
            @Valid @RequestBody LessonProgressRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        enrollmentService.updateLessonProgress(enrollmentId, request, principal);
        return ResponseEntity.ok(ApiResponse.success(null, "Progress updated"));
    }

    // ==================== CHECK ACCESS ====================
    @GetMapping("/check-access/{courseId}")
    @Operation(summary = "Check course access")
    public ResponseEntity<ApiResponse<Boolean>> checkAccess(
            @PathVariable UUID courseId,
            @AuthenticationPrincipal UserPrincipal principal) {
        boolean hasAccess = enrollmentService.hasAccess(courseId, principal);
        return ResponseEntity.ok(ApiResponse.success(hasAccess));
    }
}
