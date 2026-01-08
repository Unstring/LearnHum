package com.example.dto.home;

import com.example.dto.blog.BlogPostResponse;
import com.example.dto.course.CourseResponse;
import com.example.dto.press.PressReleaseResponse;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class HomePageResponse {
    private List<CourseResponse> featuredCourses;
    private List<BlogPostResponse> latestBlogPosts;
    private List<PressReleaseResponse> latestPressReleases;
    private Statistics statistics;
    private List<String> popularCategories;
    
    @Data
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Statistics {
        private long totalCourses;
        private long totalStudents;
        private long totalInstructors;
        private long totalCategories;
    }
}
