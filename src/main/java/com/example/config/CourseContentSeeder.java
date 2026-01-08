package com.example.config;

import com.example.entity.Course;
import com.example.entity.Lesson;
import com.example.entity.Section;
import com.example.entity.enums.LessonType;
import com.example.repository.CourseRepository;
import com.example.repository.SectionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
@Order(4)
@RequiredArgsConstructor
@Slf4j
public class CourseContentSeeder implements CommandLineRunner {
    
    private final CourseRepository courseRepository;
    private final SectionRepository sectionRepository;

    @Override
    @Transactional
    public void run(String... args) {
        List<Course> courses = courseRepository.findAll();
        
        for (Course course : courses) {
            if (course.getSections().isEmpty()) {
                log.info("Seeding content for course: {}", course.getTitle());
                seedCourseContent(course);
            }
        }
        
        log.info("Course content seeding completed");
    }

    private void seedCourseContent(Course course) {
        String courseTitle = course.getTitle();
        
        // Section 1: Introduction
        Section intro = createSection(course, "Introduction", 
            "Get started with " + courseTitle + " and understand what you'll learn", 0);
        createLesson(intro, "Welcome to the Course", 
            "Welcome! In this lesson, we'll introduce you to the course structure and what you can expect to learn.",
            LessonType.VIDEO, "https://example.com/videos/intro-welcome.mp4", 5, 0, true);
        createLesson(intro, "Course Overview", 
            "A comprehensive overview of all the topics we'll cover throughout this course.",
            LessonType.VIDEO, "https://example.com/videos/intro-overview.mp4", 8, 1, true);
        createLesson(intro, "Setting Up Your Environment", 
            "Learn how to set up your development environment and install necessary tools.",
            LessonType.VIDEO, "https://example.com/videos/intro-setup.mp4", 12, 2, false);

        // Section 2: Fundamentals
        Section fundamentals = createSection(course, "Fundamentals", 
            "Master the core concepts and foundational knowledge", 1);
        createLesson(fundamentals, "Core Concepts", 
            "Understanding the fundamental concepts that form the foundation of this subject.",
            LessonType.VIDEO, "https://example.com/videos/fund-concepts.mp4", 15, 0, false);
        createLesson(fundamentals, "Basic Principles", 
            "Learn the basic principles and best practices that will guide your learning journey.",
            LessonType.VIDEO, "https://example.com/videos/fund-principles.mp4", 18, 1, false);
        createLesson(fundamentals, "Hands-on Practice", 
            "Put your knowledge into practice with guided exercises and examples.",
            LessonType.VIDEO, "https://example.com/videos/fund-practice.mp4", 20, 2, false);
        createLesson(fundamentals, "Quiz: Test Your Knowledge", 
            "Test your understanding of the fundamental concepts covered so far.",
            LessonType.QUIZ, null, 10, 3, false);

        // Section 3: Intermediate Topics
        Section intermediate = createSection(course, "Intermediate Topics", 
            "Dive deeper into advanced concepts and techniques", 2);
        createLesson(intermediate, "Advanced Techniques", 
            "Explore advanced techniques that will take your skills to the next level.",
            LessonType.VIDEO, "https://example.com/videos/int-techniques.mp4", 25, 0, false);
        createLesson(intermediate, "Real-World Applications", 
            "See how these concepts are applied in real-world scenarios and projects.",
            LessonType.VIDEO, "https://example.com/videos/int-applications.mp4", 22, 1, false);
        createLesson(intermediate, "Case Study Analysis", 
            "Analyze real case studies to understand practical implementation strategies.",
            LessonType.VIDEO, "https://example.com/videos/int-casestudy.mp4", 30, 2, false);
        createLesson(intermediate, "Practical Assignment", 
            "Complete a practical assignment to demonstrate your understanding.",
            LessonType.ASSIGNMENT, null, 45, 3, false);

        // Section 4: Advanced Concepts
        Section advanced = createSection(course, "Advanced Concepts", 
            "Master advanced topics and professional-level skills", 3);
        createLesson(advanced, "Expert-Level Strategies", 
            "Learn expert-level strategies used by professionals in the field.",
            LessonType.VIDEO, "https://example.com/videos/adv-strategies.mp4", 28, 0, false);
        createLesson(advanced, "Optimization Techniques", 
            "Discover optimization techniques to improve performance and efficiency.",
            LessonType.VIDEO, "https://example.com/videos/adv-optimization.mp4", 26, 1, false);
        createLesson(advanced, "Best Practices", 
            "Understand industry best practices and how to apply them in your work.",
            LessonType.VIDEO, "https://example.com/videos/adv-bestpractices.mp4", 24, 2, false);
        createLesson(advanced, "Advanced Reading Materials", 
            "Supplementary reading materials to deepen your understanding of advanced topics.",
            LessonType.TEXT, null, 30, 3, false);

        // Section 5: Projects & Practice
        Section projects = createSection(course, "Projects & Practice", 
            "Apply your knowledge through hands-on projects", 4);
        createLesson(projects, "Project Planning", 
            "Learn how to plan and structure your projects effectively.",
            LessonType.VIDEO, "https://example.com/videos/proj-planning.mp4", 20, 0, false);
        createLesson(projects, "Building Your First Project", 
            "Step-by-step guide to building your first complete project.",
            LessonType.VIDEO, "https://example.com/videos/proj-first.mp4", 35, 1, false);
        createLesson(projects, "Project Review & Feedback", 
            "Review completed projects and learn from feedback and improvements.",
            LessonType.VIDEO, "https://example.com/videos/proj-review.mp4", 25, 2, false);
        createLesson(projects, "Final Project Assignment", 
            "Complete your final project to demonstrate mastery of all course concepts.",
            LessonType.ASSIGNMENT, null, 60, 3, false);

        // Section 6: Conclusion & Next Steps
        Section conclusion = createSection(course, "Conclusion & Next Steps", 
            "Wrap up your learning and plan your next steps", 5);
        createLesson(conclusion, "Course Summary", 
            "A comprehensive summary of everything you've learned in this course.",
            LessonType.VIDEO, "https://example.com/videos/conc-summary.mp4", 15, 0, false);
        createLesson(conclusion, "Career Opportunities", 
            "Explore career opportunities and how to apply your new skills professionally.",
            LessonType.VIDEO, "https://example.com/videos/conc-career.mp4", 18, 1, false);
        createLesson(conclusion, "Continuing Your Learning Journey", 
            "Resources and recommendations for continuing your learning beyond this course.",
            LessonType.VIDEO, "https://example.com/videos/conc-next.mp4", 12, 2, false);
        createLesson(conclusion, "Final Assessment", 
            "Complete the final assessment to test your overall understanding of the course.",
            LessonType.QUIZ, null, 20, 3, false);

        sectionRepository.saveAll(course.getSections());
    }

    private Section createSection(Course course, String title, String description, int order) {
        Section section = Section.builder()
            .title(title)
            .description(description)
            .displayOrder(order)
            .course(course)
            .build();
        course.getSections().add(section);
        return section;
    }

    private void createLesson(Section section, String title, String content, 
                             LessonType type, String videoUrl, int duration, 
                             int order, boolean previewable) {
        Lesson lesson = Lesson.builder()
            .title(title)
            .content(content)
            .type(type)
            .videoUrl(videoUrl)
            .durationMinutes(duration)
            .displayOrder(order)
            .previewable(previewable)
            .section(section)
            .build();
        section.getLessons().add(lesson);
    }
}
