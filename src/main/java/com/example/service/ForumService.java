package com.example.service;

import com.example.dto.common.PageResponse;
import com.example.dto.forum.*;
import com.example.entity.ForumCategory;
import com.example.entity.ForumReply;
import com.example.entity.ForumTopic;
import com.example.entity.User;
import com.example.repository.ForumCategoryRepository;
import com.example.repository.ForumReplyRepository;
import com.example.repository.ForumTopicRepository;
import com.example.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ForumService {
    
    private final ForumTopicRepository topicRepository;
    private final ForumCategoryRepository categoryRepository;
    private final ForumReplyRepository replyRepository;
    private final UserRepository userRepository;
    
    // Categories
    public List<ForumCategoryResponse> getAllCategories() {
        return categoryRepository.findAllActive().stream()
                .map(this::mapToCategoryResponse)
                .collect(Collectors.toList());
    }
    
    public ForumCategoryResponse getCategoryBySlug(String slug) {
        ForumCategory category = categoryRepository.findBySlugAndActive(slug)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        return mapToCategoryResponse(category);
    }
    
    // Topics
    public PageResponse<ForumTopicResponse> getAllTopics(int page, int size, String sortBy, String sortDir) {
        Sort sort = sortDir.equalsIgnoreCase("desc") 
                ? Sort.by(sortBy).descending() 
                : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        Page<ForumTopic> topicsPage = topicRepository.findAllActive(pageable);
        return mapToPageResponse(topicsPage);
    }
    
    public PageResponse<ForumTopicResponse> getTopicsByCategory(Long categoryId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("isPinned").descending()
                .and(Sort.by("lastReplyAt").descending()));
        Page<ForumTopic> topicsPage = topicRepository.findByCategoryAndNotDeleted(categoryId, pageable);
        return mapToPageResponse(topicsPage);
    }
    
    public PageResponse<ForumTopicResponse> searchTopics(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<ForumTopic> topicsPage = topicRepository.searchTopics(query, pageable);
        return mapToPageResponse(topicsPage);
    }
    
    public ForumTopicResponse getTopicBySlug(String slug) {
        ForumTopic topic = topicRepository.findBySlugAndNotDeleted(slug)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
        return mapToTopicResponse(topic);
    }
    
    @Transactional
    public ForumTopicResponse createTopic(ForumTopicRequest request, UUID authorId) {
        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        ForumCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        ForumTopic topic = new ForumTopic();
        topic.setTitle(request.getTitle());
        topic.setSlug(generateSlug(request.getTitle()));
        topic.setContent(request.getContent());
        topic.setCategory(category);
        topic.setAuthor(author);
        topic.setIsPinned(false);
        topic.setIsLocked(false);
        topic.setIsSolved(false);
        topic.setViewCount(0);
        topic.setReplyCount(0);
        
        topic = topicRepository.save(topic);
        
        // Update category counts
        category.setTopicCount(category.getTopicCount() + 1);
        categoryRepository.save(category);
        
        return mapToTopicResponse(topic);
    }
    
    @Transactional
    public void incrementTopicView(String slug) {
        ForumTopic topic = topicRepository.findBySlugAndNotDeleted(slug)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
        topic.setViewCount(topic.getViewCount() + 1);
        topicRepository.save(topic);
    }
    
    @Transactional
    public void deleteTopic(Long id) {
        ForumTopic topic = topicRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
        topic.setDeletedAt(LocalDateTime.now());
        topicRepository.save(topic);
        
        // Update category counts
        ForumCategory category = topic.getCategory();
        category.setTopicCount(Math.max(0, category.getTopicCount() - 1));
        categoryRepository.save(category);
    }
    
    // Replies
    public PageResponse<ForumReplyResponse> getRepliesByTopic(Long topicId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").ascending());
        Page<ForumReply> repliesPage = replyRepository.findByTopicAndNotDeleted(topicId, pageable);
        
        List<ForumReplyResponse> responses = repliesPage.getContent().stream().map(reply -> {
            ForumReplyResponse response = mapToReplyResponse(reply);
            // Load nested replies
            List<ForumReply> nestedReplies = replyRepository.findRepliesByParent(reply.getId());
            response.setReplies(nestedReplies.stream()
                    .map(this::mapToReplyResponse)
                    .collect(Collectors.toList()));
            return response;
        }).collect(Collectors.toList());
        
        PageResponse.Pagination pagination = PageResponse.Pagination.builder()
                .page(repliesPage.getNumber())
                .size(repliesPage.getSize())
                .totalElements(repliesPage.getTotalElements())
                .totalPages(repliesPage.getTotalPages())
                .hasNext(repliesPage.hasNext())
                .hasPrevious(repliesPage.hasPrevious())
                .build();
        
        PageResponse.Meta meta = PageResponse.Meta.builder()
                .pagination(pagination)
                .build();
        
        PageResponse<ForumReplyResponse> response = new PageResponse<>();
        response.setData(responses);
        response.setMeta(meta);
        
        return response;
    }
    
    @Transactional
    public ForumReplyResponse createReply(Long topicId, ForumReplyRequest request, UUID authorId) {
        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        ForumTopic topic = topicRepository.findById(topicId)
                .orElseThrow(() -> new RuntimeException("Topic not found"));
        
        if (topic.getIsLocked()) {
            throw new RuntimeException("Topic is locked");
        }
        
        ForumReply reply = new ForumReply();
        reply.setContent(request.getContent());
        reply.setTopic(topic);
        reply.setAuthor(author);
        reply.setIsSolution(false);
        reply.setLikeCount(0);
        
        if (request.getParentReplyId() != null) {
            ForumReply parentReply = replyRepository.findById(request.getParentReplyId())
                    .orElseThrow(() -> new RuntimeException("Parent reply not found"));
            reply.setParentReply(parentReply);
        }
        
        reply = replyRepository.save(reply);
        
        // Update topic counts
        topic.setReplyCount(topic.getReplyCount() + 1);
        topic.setLastReplyAt(LocalDateTime.now());
        topic.setLastReplyBy(author);
        topicRepository.save(topic);
        
        // Update category counts
        ForumCategory category = topic.getCategory();
        category.setPostCount(category.getPostCount() + 1);
        categoryRepository.save(category);
        
        return mapToReplyResponse(reply);
    }
    
    @Transactional
    public void deleteReply(Long id) {
        ForumReply reply = replyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Reply not found"));
        reply.setDeletedAt(LocalDateTime.now());
        replyRepository.save(reply);
        
        // Update topic counts
        ForumTopic topic = reply.getTopic();
        topic.setReplyCount(Math.max(0, topic.getReplyCount() - 1));
        topicRepository.save(topic);
        
        // Update category counts
        ForumCategory category = topic.getCategory();
        category.setPostCount(Math.max(0, category.getPostCount() - 1));
        categoryRepository.save(category);
    }
    
    // Helper methods
    private String generateSlug(String title) {
        String slug = title.toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .trim();
        
        // Ensure uniqueness
        String baseSlug = slug;
        int counter = 1;
        while (topicRepository.findBySlugAndNotDeleted(slug).isPresent()) {
            slug = baseSlug + "-" + counter++;
        }
        
        return slug;
    }
    
    private PageResponse<ForumTopicResponse> mapToPageResponse(Page<ForumTopic> page) {
        List<ForumTopicResponse> content = page.getContent().stream()
                .map(this::mapToTopicResponse)
                .collect(Collectors.toList());
        
        PageResponse.Pagination pagination = PageResponse.Pagination.builder()
                .page(page.getNumber())
                .size(page.getSize())
                .totalElements(page.getTotalElements())
                .totalPages(page.getTotalPages())
                .hasNext(page.hasNext())
                .hasPrevious(page.hasPrevious())
                .build();
        
        PageResponse.Meta meta = PageResponse.Meta.builder()
                .pagination(pagination)
                .build();
        
        PageResponse<ForumTopicResponse> response = new PageResponse<>();
        response.setData(content);
        response.setMeta(meta);
        
        return response;
    }
    
    private ForumTopicResponse mapToTopicResponse(ForumTopic topic) {
        return ForumTopicResponse.builder()
                .id(topic.getId())
                .title(topic.getTitle())
                .slug(topic.getSlug())
                .content(topic.getContent())
                .category(mapToCategoryResponse(topic.getCategory()))
                .author(mapToAuthorInfo(topic.getAuthor()))
                .isPinned(topic.getIsPinned())
                .isLocked(topic.getIsLocked())
                .isSolved(topic.getIsSolved())
                .viewCount(topic.getViewCount())
                .replyCount(topic.getReplyCount())
                .lastReplyAt(topic.getLastReplyAt())
                .lastReplyBy(topic.getLastReplyBy() != null ? mapToAuthorInfo(topic.getLastReplyBy()) : null)
                .createdAt(topic.getCreatedAt())
                .updatedAt(topic.getUpdatedAt())
                .build();
    }
    
    private ForumCategoryResponse mapToCategoryResponse(ForumCategory category) {
        return ForumCategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .slug(category.getSlug())
                .description(category.getDescription())
                .icon(category.getIcon())
                .color(category.getColor())
                .displayOrder(category.getDisplayOrder())
                .isActive(category.getIsActive())
                .topicCount(category.getTopicCount())
                .postCount(category.getPostCount())
                .createdAt(category.getCreatedAt())
                .updatedAt(category.getUpdatedAt())
                .build();
    }
    
    private ForumReplyResponse mapToReplyResponse(ForumReply reply) {
        ForumReplyResponse.AuthorInfo authorInfo = ForumReplyResponse.AuthorInfo.builder()
                .id(reply.getAuthor().getId())
                .firstName(reply.getAuthor().getFirstName())
                .lastName(reply.getAuthor().getLastName())
                .profileImageUrl(reply.getAuthor().getProfileImageUrl())
                .build();
        
        return ForumReplyResponse.builder()
                .id(reply.getId())
                .content(reply.getContent())
                .author(authorInfo)
                .parentReplyId(reply.getParentReply() != null ? reply.getParentReply().getId() : null)
                .isSolution(reply.getIsSolution())
                .likeCount(reply.getLikeCount())
                .createdAt(reply.getCreatedAt())
                .updatedAt(reply.getUpdatedAt())
                .build();
    }
    
    private ForumTopicResponse.AuthorInfo mapToAuthorInfo(User user) {
        return ForumTopicResponse.AuthorInfo.builder()
                .id(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .profileImageUrl(user.getProfileImageUrl())
                .build();
    }
}
