package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.course.CourseResponse;
import com.example.security.UserPrincipal;
import com.example.service.CourseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/instructor")
@RequiredArgsConstructor
@PreAuthorize("hasAnyRole('INSTRUCTOR', 'ADMIN')")
@Tag(name = "Instructor", description = "Instructor dashboard endpoints")
public class InstructorController {

    private final CourseService courseService;

    @GetMapping("/courses/list")
    @Operation(summary = "List instructor's courses")
    public ResponseEntity<ApiResponse<List<CourseResponse>>> listMyCourses(
            @AuthenticationPrincipal UserPrincipal principal,
            @PageableDefault(size = 20, sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable) {
        Page<CourseResponse> page = courseService.getInstructorCoursesPage(principal, pageable);
        return ResponseEntity.ok(ApiResponse.list(page.getContent(), page));
    }
}
