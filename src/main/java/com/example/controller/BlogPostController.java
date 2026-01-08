package com.example.controller;

import com.example.dto.blog.BlogPostRequest;
import com.example.dto.blog.BlogPostResponse;
import com.example.dto.common.PageResponse;
import com.example.security.CurrentUser;
import com.example.security.UserPrincipal;
import com.example.service.BlogPostService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/blog")
@RequiredArgsConstructor
@Tag(name = "Blog", description = "Blog post management APIs")
public class BlogPostController {
    private final BlogPostService blogPostService;

    @GetMapping("/posts")
    @Operation(summary = "Get all published blog posts")
    public ResponseEntity<PageResponse<BlogPostResponse>> getAllPublishedPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "publishedAt") String sortBy,
            @RequestParam(defaultValue = "DESC") String sortDir
    ) {
        Sort sort = sortDir.equalsIgnoreCase("ASC") ? Sort.by(sortBy).ascending() : Sort.by(sortBy).descending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(blogPostService.getAllPublishedPosts(pageable));
    }

    @GetMapping("/posts/all")
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    @Operation(summary = "Get all blog posts (admin only)")
    public ResponseEntity<PageResponse<BlogPostResponse>> getAllPosts(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        return ResponseEntity.ok(blogPostService.getAllPosts(pageable));
    }

    @GetMapping("/posts/{slug}")
    @Operation(summary = "Get blog post by slug")
    public ResponseEntity<BlogPostResponse> getPostBySlug(@PathVariable String slug) {
        return ResponseEntity.ok(blogPostService.getPostBySlug(slug));
    }

    @PostMapping("/posts/{slug}/view")
    @Operation(summary = "Increment view count")
    public ResponseEntity<BlogPostResponse> incrementViewCount(@PathVariable String slug) {
        return ResponseEntity.ok(blogPostService.incrementViewCount(slug));
    }

    @GetMapping("/posts/search")
    @Operation(summary = "Search blog posts")
    public ResponseEntity<PageResponse<BlogPostResponse>> searchPosts(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("publishedAt").descending());
        return ResponseEntity.ok(blogPostService.searchPosts(q, pageable));
    }

    @GetMapping("/posts/tag/{tag}")
    @Operation(summary = "Get posts by tag")
    public ResponseEntity<PageResponse<BlogPostResponse>> getPostsByTag(
            @PathVariable String tag,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("publishedAt").descending());
        return ResponseEntity.ok(blogPostService.getPostsByTag(tag, pageable));
    }

    @GetMapping("/posts/featured")
    @Operation(summary = "Get featured posts")
    public ResponseEntity<List<BlogPostResponse>> getFeaturedPosts(
            @RequestParam(defaultValue = "3") int limit
    ) {
        return ResponseEntity.ok(blogPostService.getFeaturedPosts(limit));
    }

    @GetMapping("/tags")
    @Operation(summary = "Get all tags")
    public ResponseEntity<List<String>> getAllTags() {
        return ResponseEntity.ok(blogPostService.getAllTags());
    }

    @PostMapping("/posts")
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    @Operation(summary = "Create blog post")
    public ResponseEntity<BlogPostResponse> createPost(
            @Valid @RequestBody BlogPostRequest request,
            @CurrentUser UserPrincipal currentUser
    ) {
        BlogPostResponse response = blogPostService.createPost(request, currentUser.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PutMapping("/posts/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'INSTRUCTOR')")
    @Operation(summary = "Update blog post")
    public ResponseEntity<BlogPostResponse> updatePost(
            @PathVariable Long id,
            @Valid @RequestBody BlogPostRequest request
    ) {
        return ResponseEntity.ok(blogPostService.updatePost(id, request));
    }

    @DeleteMapping("/posts/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete blog post")
    public ResponseEntity<Void> deletePost(@PathVariable Long id) {
        blogPostService.deletePost(id);
        return ResponseEntity.noContent().build();
    }
}
