package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.common.PageResponse;
import com.example.dto.help.*;
import com.example.security.UserPrincipal;
import com.example.service.HelpService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/help")
@RequiredArgsConstructor
public class HelpController {
    
    private final HelpService helpService;
    
    // Public endpoints
    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<HelpCategoryResponse>>> getAllCategories() {
        List<HelpCategoryResponse> categories = helpService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
    
    @GetMapping("/categories/{slug}")
    public ResponseEntity<ApiResponse<HelpCategoryResponse>> getCategoryBySlug(@PathVariable String slug) {
        HelpCategoryResponse category = helpService.getCategoryBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(category));
    }
    
    @GetMapping("/articles")
    public ResponseEntity<ApiResponse<PageResponse<HelpArticleResponse>>> getAllArticles(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<HelpArticleResponse> articles = helpService.getAllArticles(page, size);
        return ResponseEntity.ok(ApiResponse.success(articles));
    }
    
    @GetMapping("/articles/category/{categoryId}")
    public ResponseEntity<ApiResponse<PageResponse<HelpArticleResponse>>> getArticlesByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<HelpArticleResponse> articles = helpService.getArticlesByCategory(categoryId, page, size);
        return ResponseEntity.ok(ApiResponse.success(articles));
    }
    
    @GetMapping("/articles/search")
    public ResponseEntity<ApiResponse<PageResponse<HelpArticleResponse>>> searchArticles(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<HelpArticleResponse> articles = helpService.searchArticles(q, page, size);
        return ResponseEntity.ok(ApiResponse.success(articles));
    }
    
    @GetMapping("/articles/{slug}")
    public ResponseEntity<ApiResponse<HelpArticleResponse>> getArticleBySlug(@PathVariable String slug) {
        HelpArticleResponse article = helpService.getArticleBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(article));
    }
    
    @GetMapping("/articles/featured")
    public ResponseEntity<ApiResponse<List<HelpArticleResponse>>> getFeaturedArticles(
            @RequestParam(defaultValue = "6") int limit
    ) {
        List<HelpArticleResponse> articles = helpService.getFeaturedArticles(limit);
        return ResponseEntity.ok(ApiResponse.success(articles));
    }
    
    @PostMapping("/articles/{slug}/view")
    public ResponseEntity<ApiResponse<Void>> incrementArticleView(@PathVariable String slug) {
        helpService.incrementArticleView(slug);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    @PostMapping("/articles/{slug}/feedback")
    public ResponseEntity<ApiResponse<Void>> markArticleHelpful(
            @PathVariable String slug,
            @RequestParam boolean helpful
    ) {
        helpService.markArticleHelpful(slug, helpful);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    // Admin endpoints (Super Admin only)
    @GetMapping("/admin/articles")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<PageResponse<HelpArticleResponse>>> getAllArticlesForAdmin(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<HelpArticleResponse> articles = helpService.getAllArticlesForAdmin(page, size);
        return ResponseEntity.ok(ApiResponse.success(articles));
    }
    
    @GetMapping("/admin/articles/{slug}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<HelpArticleResponse>> getArticleBySlugForAdmin(@PathVariable String slug) {
        HelpArticleResponse article = helpService.getArticleBySlugForAdmin(slug);
        return ResponseEntity.ok(ApiResponse.success(article));
    }
    
    @PostMapping("/admin/articles")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<HelpArticleResponse>> createArticle(
            @Valid @RequestBody HelpArticleRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        HelpArticleResponse article = helpService.createArticle(request, principal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(article));
    }
    
    @PutMapping("/admin/articles/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<HelpArticleResponse>> updateArticle(
            @PathVariable Long id,
            @Valid @RequestBody HelpArticleRequest request
    ) {
        HelpArticleResponse article = helpService.updateArticle(id, request);
        return ResponseEntity.ok(ApiResponse.success(article));
    }
    
    @DeleteMapping("/admin/articles/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteArticle(@PathVariable Long id) {
        helpService.deleteArticle(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    @PostMapping("/admin/categories")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<HelpCategoryResponse>> createCategory(
            @Valid @RequestBody HelpCategoryRequest request
    ) {
        HelpCategoryResponse category = helpService.createCategory(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(category));
    }
    
    @PutMapping("/admin/categories/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<HelpCategoryResponse>> updateCategory(
            @PathVariable Long id,
            @Valid @RequestBody HelpCategoryRequest request
    ) {
        HelpCategoryResponse category = helpService.updateCategory(id, request);
        return ResponseEntity.ok(ApiResponse.success(category));
    }
    
    @DeleteMapping("/admin/categories/{id}")
    @PreAuthorize("hasRole('SUPER_ADMIN')")
    public ResponseEntity<ApiResponse<Void>> deleteCategory(@PathVariable Long id) {
        helpService.deleteCategory(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
