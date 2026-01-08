package com.example.service;

import com.example.dto.home.HomePageResponse;
import com.example.entity.BlogPost;
import com.example.entity.Course;
import com.example.entity.PressRelease;
import com.example.entity.enums.BlogStatus;
import com.example.entity.enums.CourseStatus;
import com.example.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class HomePageService {
    
    private final CourseRepository courseRepository;
    private final BlogPostRepository blogPostRepository;
    private final PressReleaseRepository pressReleaseRepository;
    private final UserRepository userRepository;
    private final CategoryRepository categoryRepository;
    private final CourseService courseService;
    private final BlogPostService blogPostService;
    private final PressReleaseService pressReleaseService;
    
    @Transactional(readOnly = true)
    public HomePageResponse getHomePageData() {
        // Get featured courses (published, ordered by rating/enrollment)
        List<Course> featuredCourses = courseRepository.findAll(
                PageRequest.of(0, 6, Sort.by("createdAt").descending())
        ).getContent().stream()
                .filter(course -> course.getStatus() == CourseStatus.PUBLISHED)
                .limit(6)
                .collect(Collectors.toList());
        
        // Get latest blog posts
        List<BlogPost> latestBlogs = blogPostRepository.findAll(
                PageRequest.of(0, 3, Sort.by("publishedAt").descending())
        ).getContent().stream()
                .filter(post -> post.getStatus() == BlogStatus.PUBLISHED)
                .limit(3)
                .collect(Collectors.toList());
        
        // Get latest press releases
        List<PressRelease> latestPress = pressReleaseRepository.findByStatus(
                PressRelease.Status.PUBLISHED,
                PageRequest.of(0, 3, Sort.by("releaseDate").descending())
        ).getContent();
        
        // Get statistics
        long totalCourses = courseRepository.findAll().stream()
                .filter(course -> course.getStatus() == CourseStatus.PUBLISHED)
                .count();
        long totalStudents = userRepository.count();
        long totalInstructors = userRepository.findAll().stream()
                .filter(user -> user.getRoles().stream()
                        .anyMatch(role -> role.getName().equals("INSTRUCTOR")))
                .count();
        long totalCategories = categoryRepository.count();
        
        // Get popular categories (top 6)
        List<String> popularCategories = categoryRepository.findAll(
                PageRequest.of(0, 6, Sort.by("name").ascending())
        ).getContent().stream()
                .map(category -> category.getName())
                .collect(Collectors.toList());
        
        return HomePageResponse.builder()
                .featuredCourses(featuredCourses.stream()
                        .map(courseService::mapToResponse)
                        .collect(Collectors.toList()))
                .latestBlogPosts(latestBlogs.stream()
                        .map(blogPostService::mapToResponse)
                        .collect(Collectors.toList()))
                .latestPressReleases(latestPress.stream()
                        .map(pressReleaseService::mapToResponse)
                        .collect(Collectors.toList()))
                .statistics(HomePageResponse.Statistics.builder()
                        .totalCourses(totalCourses)
                        .totalStudents(totalStudents)
                        .totalInstructors(totalInstructors)
                        .totalCategories(totalCategories)
                        .build())
                .popularCategories(popularCategories)
                .build();
    }
}
