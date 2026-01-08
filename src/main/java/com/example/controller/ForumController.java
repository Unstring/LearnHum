package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.common.PageResponse;
import com.example.dto.forum.*;
import com.example.security.UserPrincipal;
import com.example.service.ForumService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/forum")
@RequiredArgsConstructor
public class ForumController {
    
    private final ForumService forumService;
    
    // Categories
    @GetMapping("/categories")
    public ResponseEntity<ApiResponse<List<ForumCategoryResponse>>> getAllCategories() {
        List<ForumCategoryResponse> categories = forumService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
    
    @GetMapping("/categories/{slug}")
    public ResponseEntity<ApiResponse<ForumCategoryResponse>> getCategoryBySlug(@PathVariable String slug) {
        ForumCategoryResponse category = forumService.getCategoryBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(category));
    }
    
    // Topics
    @GetMapping("/topics")
    public ResponseEntity<ApiResponse<PageResponse<ForumTopicResponse>>> getAllTopics(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            @RequestParam(defaultValue = "createdAt") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir
    ) {
        PageResponse<ForumTopicResponse> topics = forumService.getAllTopics(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(topics));
    }
    
    @GetMapping("/topics/category/{categoryId}")
    public ResponseEntity<ApiResponse<PageResponse<ForumTopicResponse>>> getTopicsByCategory(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<ForumTopicResponse> topics = forumService.getTopicsByCategory(categoryId, page, size);
        return ResponseEntity.ok(ApiResponse.success(topics));
    }
    
    @GetMapping("/topics/search")
    public ResponseEntity<ApiResponse<PageResponse<ForumTopicResponse>>> searchTopics(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<ForumTopicResponse> topics = forumService.searchTopics(q, page, size);
        return ResponseEntity.ok(ApiResponse.success(topics));
    }
    
    @GetMapping("/topics/{slug}")
    public ResponseEntity<ApiResponse<ForumTopicResponse>> getTopicBySlug(@PathVariable String slug) {
        ForumTopicResponse topic = forumService.getTopicBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(topic));
    }
    
    @PostMapping("/topics/{slug}/view")
    public ResponseEntity<ApiResponse<Void>> incrementTopicView(@PathVariable String slug) {
        forumService.incrementTopicView(slug);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    @PostMapping("/topics")
    public ResponseEntity<ApiResponse<ForumTopicResponse>> createTopic(
            @Valid @RequestBody ForumTopicRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        ForumTopicResponse topic = forumService.createTopic(request, principal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(topic));
    }
    
    @DeleteMapping("/topics/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteTopic(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        forumService.deleteTopic(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    // Replies
    @GetMapping("/topics/{topicId}/replies")
    public ResponseEntity<ApiResponse<PageResponse<ForumReplyResponse>>> getRepliesByTopic(
            @PathVariable Long topicId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        PageResponse<ForumReplyResponse> replies = forumService.getRepliesByTopic(topicId, page, size);
        return ResponseEntity.ok(ApiResponse.success(replies));
    }
    
    @PostMapping("/topics/{topicId}/replies")
    public ResponseEntity<ApiResponse<ForumReplyResponse>> createReply(
            @PathVariable Long topicId,
            @Valid @RequestBody ForumReplyRequest request,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        ForumReplyResponse reply = forumService.createReply(topicId, request, principal.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.success(reply));
    }
    
    @DeleteMapping("/replies/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteReply(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        forumService.deleteReply(id);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
}
