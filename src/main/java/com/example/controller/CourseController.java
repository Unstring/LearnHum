package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.common.BulkDeleteRequest;
import com.example.dto.common.BulkRequest;
import com.example.dto.common.BulkResult;
import com.example.dto.course.*;
import com.example.security.UserPrincipal;
import com.example.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/courses")
@RequiredArgsConstructor
@Tag(name = "Courses", description = "Course management endpoints")
public class CourseController {

    private final CourseService courseService;

    // ==================== LIST ====================
    @GetMapping("/list")
    @Operation(summary = "List all published courses with pagination")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> list(
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        return ResponseEntity.ok(courseService.listPublishedCourses(pageable));
    }

    @GetMapping("/search")
    @Operation(summary = "Search courses")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> search(
            @RequestParam String q,
            @PageableDefault(size = 20) Pageable pageable) {
        return ResponseEntity.ok(courseService.searchCourses(q, pageable));
    }

    @PostMapping("/filter")
    @Operation(summary = "Filter courses with advanced criteria")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> filter(
            @RequestBody CourseFilterRequest filterRequest) {
        return ResponseEntity.ok(courseService.filterCourses(filterRequest));
    }

    // ==================== FETCH ====================
    @GetMapping("/fetch/{id}")
    @Operation(summary = "Fetch course by ID")
    public ResponseEntity<ApiResponse<CourseResponse>> fetchById(@PathVariable UUID id) {
        return ResponseEntity.ok(ApiResponse.success(courseService.getCourseById(id)));
    }

    @GetMapping("/fetch/slug/{slug}")
    @Operation(summary = "Fetch course by slug")
    public ResponseEntity<ApiResponse<CourseResponse>> fetchBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(ApiResponse.success(courseService.getCourseBySlug(slug)));
    }

    // ==================== CREATE ====================
    @PostMapping("/create")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Create a new course")
    public ResponseEntity<ApiResponse<CourseResponse>> create(
            @Valid @RequestBody CourseRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        CourseResponse response = courseService.createCourse(request, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(response, "Course created successfully"));
    }

    // ==================== UPDATE ====================
    @PutMapping("/update/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Update a course")
    public ResponseEntity<ApiResponse<CourseResponse>> update(
            @PathVariable UUID id,
            @Valid @RequestBody CourseRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        CourseResponse response = courseService.updateCourse(id, request, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Course updated successfully"));
    }

    // ==================== DELETE ====================
    @DeleteMapping("/delete/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Delete a course (soft delete)")
    public ResponseEntity<ApiResponse<Void>> delete(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserPrincipal principal) {
        courseService.deleteCourse(id, principal);
        return ResponseEntity.ok(ApiResponse.deleted("Course deleted successfully"));
    }

    // ==================== BULK OPERATIONS ====================
    @PostMapping("/bulk-create")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Bulk create courses")
    public ResponseEntity<ApiResponse<BulkResult<CourseResponse>>> bulkCreate(
            @Valid @RequestBody BulkRequest<CourseRequest> request,
            @AuthenticationPrincipal UserPrincipal principal) {
        BulkResult<CourseResponse> result = courseService.bulkCreateCourses(request.getItems(), principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.bulkResult(result, result.getSuccessCount(), 
                        String.format("Bulk create completed: %d succeeded, %d failed", 
                                result.getSuccessCount(), result.getFailureCount())));
    }

    @PutMapping("/bulk-update")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Bulk update courses")
    public ResponseEntity<ApiResponse<BulkResult<CourseResponse>>> bulkUpdate(
            @Valid @RequestBody List<CourseUpdateRequest> requests,
            @AuthenticationPrincipal UserPrincipal principal) {
        BulkResult<CourseResponse> result = courseService.bulkUpdateCourses(requests, principal);
        return ResponseEntity.ok(ApiResponse.bulkResult(result, result.getSuccessCount(),
                String.format("Bulk update completed: %d succeeded, %d failed",
                        result.getSuccessCount(), result.getFailureCount())));
    }

    @DeleteMapping("/bulk-delete")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Bulk delete courses")
    public ResponseEntity<ApiResponse<BulkResult<UUID>>> bulkDelete(
            @Valid @RequestBody BulkDeleteRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        BulkResult<UUID> result = courseService.bulkDeleteCourses(request.getIds(), principal);
        return ResponseEntity.ok(ApiResponse.bulkResult(result, result.getSuccessCount(),
                String.format("Bulk delete completed: %d succeeded, %d failed",
                        result.getSuccessCount(), result.getFailureCount())));
    }

    // ==================== ADDITIONAL ACTIONS ====================
    @PostMapping("/publish/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Publish a course")
    public ResponseEntity<ApiResponse<CourseResponse>> publish(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserPrincipal principal) {
        CourseResponse response = courseService.publishCourse(id, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Course published successfully"));
    }

    @PostMapping("/archive/{id}")
    @PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
    @Operation(summary = "Archive a course")
    public ResponseEntity<ApiResponse<CourseResponse>> archive(
            @PathVariable UUID id,
            @AuthenticationPrincipal UserPrincipal principal) {
        CourseResponse response = courseService.archiveCourse(id, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Course archived successfully"));
    }
}
