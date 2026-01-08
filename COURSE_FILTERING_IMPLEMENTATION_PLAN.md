# Advanced Course Filtering Implementation Plan

## Backend Implementation

### 1. DTO Created ✅
- `CourseFilterRequest.java` - Comprehensive filter parameters

### 2. Service Method (TODO)
Add to `CourseService.java`:
```java
public PageResponse<CourseResponse> filterCourses(CourseFilterRequest filter) {
    // Build dynamic query with specifications
    // Apply all filters
    // Return paginated results
}
```

### 3. Controller Endpoint (TODO)
Add to `CourseController.java`:
```java
@PostMapping("/filter")
public ResponseEntity<ApiResponse<PageResponse<CourseResponse>>> filter(
    @RequestBody CourseFilterRequest filter) {
    return ResponseEntity.ok(ApiResponse.success(courseService.filterCourses(filter)));
}
```

### 4. Filters to Implement
- ✅ Search (text search in title, description)
- ✅ Categories (multiple selection)
- ✅ Levels (BEGINNER, INTERMEDIATE, ADVANCED)
- ✅ Price range (min/max slider)
- ✅ Free courses only
- ✅ Pricing type (ONE_TIME, SUBSCRIPTION)
- ✅ Minimum rating
- ✅ Duration range
- ✅ Languages
- ✅ Featured only
- ✅ By instructor
- ✅ By tags
- ✅ Sorting (price, rating, popularity, newest, title)

## Frontend Implementation

### 1. API Client (TODO)
Update `frontend/src/api/courses.ts`:
```typescript
filterCourses: async (filters: CourseFilterRequest) => {
  const response = await apiClient.post('/courses/filter', filters);
  return response.data;
}
```

### 2. Courses Page Redesign (TODO)
`frontend/src/pages/public/CoursesPage.tsx`:

#### Layout:
```
┌─────────────────────────────────────────┐
│           Header & Search Bar            │
├──────────┬──────────────────────────────┤
│          │                              │
│ Filters  │      Course Grid             │
│ Sidebar  │      (Cards)                 │
│          │                              │
│          │      Pagination              │
└──────────┴──────────────────────────────┘
```

#### Filter Sidebar Components:
1. **Search Box**
   - Text input with search icon
   - Real-time search

2. **Categories**
   - Checkbox list
   - Show all categories from API
   - Multi-select

3. **Price Range**
   - Dual-handle slider (min/max)
   - Free courses checkbox
   - Price input fields

4. **Level**
   - Radio buttons or checkboxes
   - Beginner, Intermediate, Advanced

5. **Rating**
   - Star rating filter (4+ stars, 3+ stars, etc.)
   - Slider for minimum rating

6. **Duration**
   - Slider for hours
   - Predefined ranges (0-5h, 5-10h, 10-20h, 20+h)

7. **Language**
   - Dropdown or checkbox list
   - Multi-select

8. **Features**
   - Featured courses only checkbox
   - Has certificate checkbox
   - Has subtitles checkbox

9. **Sort By**
   - Dropdown with options:
     - Most Popular
     - Highest Rated
     - Newest First
     - Price: Low to High
     - Price: High to Low
     - Title: A-Z

10. **Clear Filters Button**
    - Reset all filters

#### Course Grid:
- Responsive grid (1-2-3-4 columns)
- Course cards with:
  - Thumbnail
  - Title
  - Instructor
  - Rating
  - Price
  - Level badge
  - Duration
  - Enrollment count
- Hover effects
- Click to detail page

#### Active Filters Display:
- Show applied filters as chips/tags
- Click to remove individual filter
- "X results found" counter

### 3. Mobile Responsive:
- Filters in drawer/modal on mobile
- Filter button to open drawer
- Sticky filter button

### 4. State Management:
- Use React Query for data fetching
- URL params for filter state (shareable links)
- Debounced search
- Loading states
- Empty states

## Similar to E-commerce Filters

### Amazon-style Features:
- ✅ Multi-select categories
- ✅ Price range slider
- ✅ Rating filter
- ✅ Multiple sort options
- ✅ Active filters display
- ✅ Results count
- ✅ Clear all filters

### Additional Features:
- Filter by instructor
- Filter by duration
- Filter by language
- Featured/popular badges
- Free courses filter

## Implementation Steps

1. ✅ Create CourseFilterRequest DTO
2. ⏳ Implement CourseService.filterCourses()
3. ⏳ Add controller endpoint
4. ⏳ Update SecurityConfig (public access)
5. ⏳ Create frontend API client method
6. ⏳ Build filter sidebar component
7. ⏳ Build course grid component
8. ⏳ Implement URL state management
9. ⏳ Add mobile responsive drawer
10. ⏳ Test all filters
11. ⏳ Add loading/empty states
12. ⏳ Polish UI/UX

## Next Action
Continue with CourseService implementation for dynamic filtering using JPA Specifications.
