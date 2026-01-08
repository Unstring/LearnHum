package com.example.service;

import com.example.dto.common.ApiResponse;
import com.example.dto.common.BulkResult;
import com.example.dto.course.*;
import com.example.entity.*;
import com.example.entity.enums.CourseLevel;
import com.example.entity.enums.CourseStatus;
import com.example.entity.enums.PricingType;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.*;
import com.example.security.UserPrincipal;
import jakarta.persistence.criteria.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.text.Normalizer;
import java.util.*;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class CourseService {

    private final CourseRepository courseRepository;
    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final SectionRepository sectionRepository;
    private final LessonRepository lessonRepository;

    private static final Pattern NONLATIN = Pattern.compile("[^\\w-]");
    private static final Pattern WHITESPACE = Pattern.compile("[\\s]");

    // ==================== LIST ====================
    @Transactional(readOnly = true)
    public ApiResponse<List<CourseResponse>> listPublishedCourses(Pageable pageable) {
        Page<Course> page = courseRepository.findByStatusAndDeletedFalse(CourseStatus.PUBLISHED, pageable);
        List<CourseResponse> courses = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return ApiResponse.<CourseResponse>list(courses, page);
    }

    @Transactional(readOnly = true)
    public ApiResponse<List<CourseResponse>> searchCourses(String query, Pageable pageable) {
        Page<Course> page = courseRepository.searchCourses(query, pageable);
        List<CourseResponse> courses = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return ApiResponse.<CourseResponse>list(courses, page);
    }

    @Transactional(readOnly = true)
    public ApiResponse<List<CourseResponse>> filterCourses(CourseFilterRequest filterRequest) {
        Specification<Course> spec = buildCourseSpecification(filterRequest);
        
        // Build pageable with sorting
        Pageable pageable = buildPageable(filterRequest);
        
        Page<Course> page = courseRepository.findAll(spec, pageable);
        List<CourseResponse> courses = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        
        return ApiResponse.<CourseResponse>list(courses, page);
    }

    private Specification<Course> buildCourseSpecification(CourseFilterRequest filter) {
        return (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();
            
            // Always filter out deleted courses
            predicates.add(cb.isFalse(root.get("deleted")));
            
            // Only show published courses for public access
            predicates.add(cb.equal(root.get("status"), CourseStatus.PUBLISHED));
            
            // Search filter
            if (filter.getSearch() != null && !filter.getSearch().trim().isEmpty()) {
                String searchPattern = "%" + filter.getSearch().toLowerCase() + "%";
                Predicate titleMatch = cb.like(cb.lower(root.get("title")), searchPattern);
                Predicate descMatch = cb.like(cb.lower(root.get("description")), searchPattern);
                Predicate shortDescMatch = cb.like(cb.lower(root.get("shortDescription")), searchPattern);
                predicates.add(cb.or(titleMatch, descMatch, shortDescMatch));
            }
            
            // Category filter
            if (filter.getCategories() != null && !filter.getCategories().isEmpty()) {
                Join<Course, Category> categoryJoin = root.join("category", JoinType.LEFT);
                predicates.add(categoryJoin.get("slug").in(filter.getCategories()));
            }
            
            // Level filter
            if (filter.getLevels() != null && !filter.getLevels().isEmpty()) {
                predicates.add(root.get("level").in(filter.getLevels()));
            }
            
            // Price filters
            if (filter.getIsFree() != null && filter.getIsFree()) {
                predicates.add(cb.equal(root.get("pricingType"), PricingType.FREE));
            } else {
                if (filter.getMinPrice() != null) {
                    predicates.add(cb.or(
                        cb.equal(root.get("pricingType"), PricingType.FREE),
                        cb.greaterThanOrEqualTo(root.get("price"), filter.getMinPrice())
                    ));
                }
                if (filter.getMaxPrice() != null) {
                    predicates.add(cb.or(
                        cb.equal(root.get("pricingType"), PricingType.FREE),
                        cb.lessThanOrEqualTo(root.get("price"), filter.getMaxPrice())
                    ));
                }
            }
            
            // Pricing type filter
            if (filter.getPricingType() != null) {
                predicates.add(cb.equal(root.get("pricingType"), filter.getPricingType()));
            }
            
            // Rating filter
            if (filter.getMinRating() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("averageRating"), filter.getMinRating()));
            }
            
            // Duration filters
            if (filter.getMinDuration() != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("durationMinutes"), filter.getMinDuration()));
            }
            if (filter.getMaxDuration() != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("durationMinutes"), filter.getMaxDuration()));
            }
            
            // Language filter
            if (filter.getLanguages() != null && !filter.getLanguages().isEmpty()) {
                predicates.add(root.get("language").in(filter.getLanguages()));
            }
            
            // Featured filter
            if (filter.getFeaturedOnly() != null && filter.getFeaturedOnly()) {
                predicates.add(cb.isTrue(root.get("featured")));
            }
            
            // Instructor filter
            if (filter.getInstructorId() != null) {
                Join<Course, User> instructorJoin = root.join("instructor", JoinType.LEFT);
                predicates.add(cb.equal(instructorJoin.get("id"), UUID.fromString(filter.getInstructorId())));
            }
            
            // Tags filter
            if (filter.getTags() != null && !filter.getTags().isEmpty()) {
                Join<Course, String> tagsJoin = root.join("tags", JoinType.LEFT);
                predicates.add(tagsJoin.in(filter.getTags()));
            }
            
            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }

    private Pageable buildPageable(CourseFilterRequest filter) {
        int page = filter.getPage() != null ? filter.getPage() : 0;
        int size = filter.getSize() != null ? filter.getSize() : 12;
        
        Sort sort = Sort.unsorted();
        String sortBy = filter.getSortBy() != null ? filter.getSortBy() : "createdAt";
        String direction = filter.getSortDirection() != null ? filter.getSortDirection() : "desc";
        
        Sort.Direction sortDirection = "asc".equalsIgnoreCase(direction) ? Sort.Direction.ASC : Sort.Direction.DESC;
        
        switch (sortBy.toLowerCase()) {
            case "price":
                sort = Sort.by(sortDirection, "price");
                break;
            case "rating":
                sort = Sort.by(sortDirection, "averageRating");
                break;
            case "popularity":
                sort = Sort.by(sortDirection, "totalEnrollments");
                break;
            case "title":
                sort = Sort.by(sortDirection, "title");
                break;
            case "newest":
                sort = Sort.by(Sort.Direction.DESC, "createdAt");
                break;
            default:
                sort = Sort.by(sortDirection, "createdAt");
        }
        
        return PageRequest.of(page, size, sort);
    }

    @Transactional(readOnly = true)
    public ApiResponse<List<CourseResponse>> getInstructorCourses(UserPrincipal principal, Pageable pageable) {
        User instructor = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
        Page<Course> page = courseRepository.findByInstructorAndDeletedFalse(instructor, pageable);
        List<CourseResponse> courses = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        return ApiResponse.<CourseResponse>list(courses, page);
    }

    @Transactional(readOnly = true)
    public Page<CourseResponse> getInstructorCoursesPage(UserPrincipal principal, Pageable pageable) {
        User instructor = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
        Page<Course> page = courseRepository.findByInstructorAndDeletedFalse(instructor, pageable);
        return page.map(this::mapToResponse);
    }

    // ==================== FETCH ====================
    @Transactional(readOnly = true)
    public CourseResponse getCourseBySlug(String slug) {
        Course course = courseRepository.findBySlugAndDeletedFalse(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "slug", slug));
        return mapToResponse(course);
    }

    @Transactional(readOnly = true)
    public CourseResponse getCourseById(UUID id) {
        Course course = courseRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", id));
        return mapToResponse(course);
    }

    // ==================== CREATE ====================
    @Transactional
    public CourseResponse createCourse(CourseRequest request, UserPrincipal principal) {
        User instructor = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        String slug = generateSlug(request.getTitle());

        Course course = Course.builder()
                .title(request.getTitle())
                .slug(slug)
                .shortDescription(request.getShortDescription())
                .description(request.getDescription())
                .thumbnailUrl(request.getThumbnailUrl())
                .previewVideoUrl(request.getPreviewVideoUrl())
                .level(request.getLevel())
                .pricingType(request.getPricingType())
                .price(request.getPrice())
                .discountPrice(request.getDiscountPrice())
                .language(request.getLanguage())
                .instructor(instructor)
                .status(CourseStatus.DRAFT)
                .tags(request.getTags())
                .requirements(request.getRequirements())
                .objectives(request.getObjectives())
                .totalEnrollments(0)
                .totalRatings(0)
                .averageRating(0.0)
                .durationMinutes(0)
                .build();

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
            course.setCategory(category);
        }

        course = courseRepository.save(course);
        log.info("Course created: {} by instructor: {}", course.getSlug(), instructor.getEmail());

        return mapToResponse(course);
    }

    // ==================== UPDATE ====================
    @Transactional
    public CourseResponse updateCourse(UUID courseId, CourseRequest request, UserPrincipal principal) {
        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        validateCourseOwnership(course, principal);

        course.setTitle(request.getTitle());
        course.setShortDescription(request.getShortDescription());
        course.setDescription(request.getDescription());
        course.setThumbnailUrl(request.getThumbnailUrl());
        course.setPreviewVideoUrl(request.getPreviewVideoUrl());
        course.setLevel(request.getLevel());
        course.setPricingType(request.getPricingType());
        course.setPrice(request.getPrice());
        course.setDiscountPrice(request.getDiscountPrice());
        course.setLanguage(request.getLanguage());
        course.setTags(request.getTags());
        course.setRequirements(request.getRequirements());
        course.setObjectives(request.getObjectives());

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new ResourceNotFoundException("Category", "id", request.getCategoryId()));
            course.setCategory(category);
        }

        course = courseRepository.save(course);
        log.info("Course updated: {}", course.getSlug());
        return mapToResponse(course);
    }

    // ==================== DELETE ====================
    @Transactional
    public void deleteCourse(UUID courseId, UserPrincipal principal) {
        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        validateCourseOwnership(course, principal);

        course.softDelete();
        courseRepository.save(course);
        log.info("Course soft deleted: {} at {}", course.getSlug(), course.getDeletedAt());
    }

    // ==================== BULK OPERATIONS ====================
    @Transactional
    public BulkResult<CourseResponse> bulkCreateCourses(List<CourseRequest> requests, UserPrincipal principal) {
        BulkResult<CourseResponse> result = new BulkResult<>();
        result.setSuccessful(new ArrayList<>());
        result.setFailed(new ArrayList<>());

        for (int i = 0; i < requests.size(); i++) {
            try {
                CourseResponse response = createCourse(requests.get(i), principal);
                result.getSuccessful().add(response);
            } catch (Exception e) {
                result.getFailed().add(BulkResult.FailedItem.builder()
                        .index(i)
                        .error(e.getMessage())
                        .build());
            }
        }

        result.setSuccessCount(result.getSuccessful().size());
        result.setFailureCount(result.getFailed().size());
        return result;
    }

    @Transactional
    public BulkResult<CourseResponse> bulkUpdateCourses(List<CourseUpdateRequest> requests, UserPrincipal principal) {
        BulkResult<CourseResponse> result = new BulkResult<>();
        result.setSuccessful(new ArrayList<>());
        result.setFailed(new ArrayList<>());

        for (int i = 0; i < requests.size(); i++) {
            CourseUpdateRequest req = requests.get(i);
            try {
                CourseResponse response = updateCourse(req.getId(), req, principal);
                result.getSuccessful().add(response);
            } catch (Exception e) {
                result.getFailed().add(BulkResult.FailedItem.builder()
                        .index(i)
                        .id(req.getId())
                        .error(e.getMessage())
                        .build());
            }
        }

        result.setSuccessCount(result.getSuccessful().size());
        result.setFailureCount(result.getFailed().size());
        return result;
    }

    @Transactional
    public BulkResult<UUID> bulkDeleteCourses(List<UUID> ids, UserPrincipal principal) {
        BulkResult<UUID> result = new BulkResult<>();
        result.setSuccessful(new ArrayList<>());
        result.setFailed(new ArrayList<>());

        for (int i = 0; i < ids.size(); i++) {
            UUID id = ids.get(i);
            try {
                deleteCourse(id, principal);
                result.getSuccessful().add(id);
            } catch (Exception e) {
                result.getFailed().add(BulkResult.FailedItem.builder()
                        .index(i)
                        .id(id)
                        .error(e.getMessage())
                        .build());
            }
        }

        result.setSuccessCount(result.getSuccessful().size());
        result.setFailureCount(result.getFailed().size());
        return result;
    }

    // ==================== ACTIONS ====================
    @Transactional
    public CourseResponse publishCourse(UUID courseId, UserPrincipal principal) {
        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        validateCourseOwnership(course, principal);

        if (course.getSections().isEmpty()) {
            throw new BadRequestException("Course must have at least one section before publishing");
        }

        course.setStatus(CourseStatus.PUBLISHED);
        course = courseRepository.save(course);
        log.info("Course published: {}", course.getSlug());

        return mapToResponse(course);
    }

    @Transactional
    public CourseResponse archiveCourse(UUID courseId, UserPrincipal principal) {
        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        validateCourseOwnership(course, principal);

        course.setStatus(CourseStatus.ARCHIVED);
        course = courseRepository.save(course);
        log.info("Course archived: {}", course.getSlug());

        return mapToResponse(course);
    }

    @Transactional
    public Section addSection(UUID courseId, SectionRequest request, UserPrincipal principal) {
        Course course = courseRepository.findByIdAndDeletedFalse(courseId)
                .orElseThrow(() -> new ResourceNotFoundException("Course", "id", courseId));

        validateCourseOwnership(course, principal);

        int maxOrder = sectionRepository.findMaxDisplayOrderByCourseId(courseId);

        Section section = Section.builder()
                .title(request.getTitle())
                .description(request.getDescription())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : maxOrder + 1)
                .course(course)
                .build();

        return sectionRepository.save(section);
    }

    @Transactional
    public Lesson addLesson(UUID sectionId, LessonRequest request, UserPrincipal principal) {
        Section section = sectionRepository.findById(sectionId)
                .orElseThrow(() -> new ResourceNotFoundException("Section", "id", sectionId));

        validateCourseOwnership(section.getCourse(), principal);

        int maxOrder = lessonRepository.findMaxDisplayOrderBySectionId(sectionId);

        Lesson lesson = Lesson.builder()
                .title(request.getTitle())
                .content(request.getContent())
                .type(request.getType())
                .videoUrl(request.getVideoUrl())
                .durationMinutes(request.getDurationMinutes())
                .displayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : maxOrder + 1)
                .previewable(request.isPreviewable())
                .section(section)
                .build();

        lesson = lessonRepository.save(lesson);
        updateCourseDuration(section.getCourse());

        return lesson;
    }

    // ==================== HELPERS ====================
    private void validateCourseOwnership(Course course, UserPrincipal principal) {
        if (!course.getInstructor().getId().equals(principal.getId())) {
            boolean isAdmin = principal.getAuthorities().stream()
                    .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
            if (!isAdmin) {
                throw new AccessDeniedException("You don't have permission to modify this course");
            }
        }
    }

    private void updateCourseDuration(Course course) {
        int totalDuration = course.getSections().stream()
                .flatMap(s -> s.getLessons().stream())
                .mapToInt(l -> l.getDurationMinutes() != null ? l.getDurationMinutes() : 0)
                .sum();
        course.setDurationMinutes(totalDuration);
        courseRepository.save(course);
    }

    private String generateSlug(String title) {
        String nowhitespace = WHITESPACE.matcher(title).replaceAll("-");
        String normalized = Normalizer.normalize(nowhitespace, Normalizer.Form.NFD);
        String slug = NONLATIN.matcher(normalized).replaceAll("");
        slug = slug.toLowerCase(Locale.ENGLISH);

        if (courseRepository.existsBySlug(slug)) {
            slug = slug + "-" + UUID.randomUUID().toString().substring(0, 8);
        }
        return slug;
    }

    public CourseResponse mapToResponse(Course course) {
        List<CourseResponse.SectionDto> sections = course.getSections().stream()
                .map(section -> CourseResponse.SectionDto.builder()
                        .id(section.getId())
                        .title(section.getTitle())
                        .description(section.getDescription())
                        .displayOrder(section.getDisplayOrder())
                        .lessons(section.getLessons().stream()
                                .map(lesson -> CourseResponse.LessonDto.builder()
                                        .id(lesson.getId())
                                        .title(lesson.getTitle())
                                        .type(lesson.getType().name())
                                        .durationMinutes(lesson.getDurationMinutes())
                                        .displayOrder(lesson.getDisplayOrder())
                                        .previewable(lesson.isPreviewable())
                                        .build())
                                .collect(Collectors.toList()))
                        .build())
                .collect(Collectors.toList());

        return CourseResponse.builder()
                .id(course.getId())
                .title(course.getTitle())
                .slug(course.getSlug())
                .shortDescription(course.getShortDescription())
                .description(course.getDescription())
                .thumbnailUrl(course.getThumbnailUrl())
                .previewVideoUrl(course.getPreviewVideoUrl())
                .level(course.getLevel())
                .status(course.getStatus())
                .pricingType(course.getPricingType())
                .price(course.getPrice())
                .discountPrice(course.getDiscountPrice())
                .language(course.getLanguage())
                .durationMinutes(course.getDurationMinutes())
                .featured(course.isFeatured())
                .averageRating(course.getAverageRating())
                .totalRatings(course.getTotalRatings())
                .totalEnrollments(course.getTotalEnrollments())
                .instructor(CourseResponse.InstructorDto.builder()
                        .id(course.getInstructor().getId())
                        .firstName(course.getInstructor().getFirstName())
                        .lastName(course.getInstructor().getLastName())
                        .profileImageUrl(course.getInstructor().getProfileImageUrl())
                        .bio(course.getInstructor().getBio())
                        .build())
                .category(course.getCategory() != null ? CourseResponse.CategoryDto.builder()
                        .id(course.getCategory().getId())
                        .name(course.getCategory().getName())
                        .slug(course.getCategory().getSlug())
                        .build() : null)
                .tags(course.getTags())
                .requirements(course.getRequirements())
                .objectives(course.getObjectives())
                .sections(sections)
                .createdAt(course.getCreatedAt())
                .updatedAt(course.getUpdatedAt())
                .build();
    }
}
