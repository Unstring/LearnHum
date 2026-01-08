package com.example.service;

import com.example.dto.blog.BlogPostRequest;
import com.example.dto.blog.BlogPostResponse;
import com.example.dto.common.PageResponse;
import com.example.entity.BlogPost;
import com.example.entity.User;
import com.example.entity.enums.BlogStatus;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.BlogPostRepository;
import com.example.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BlogPostService {
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public PageResponse<BlogPostResponse> getAllPublishedPosts(Pageable pageable) {
        Page<BlogPost> posts = blogPostRepository.findByStatusAndDeletedAtIsNull(BlogStatus.PUBLISHED, pageable);
        return mapToPageResponse(posts);
    }

    @Transactional(readOnly = true)
    public PageResponse<BlogPostResponse> getAllPosts(Pageable pageable) {
        Page<BlogPost> posts = blogPostRepository.findByDeletedAtIsNull(pageable);
        return mapToPageResponse(posts);
    }

    @Transactional(readOnly = true)
    public BlogPostResponse getPostBySlug(String slug) {
        BlogPost post = blogPostRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with slug: " + slug));
        return mapToResponse(post);
    }

    @Transactional
    public BlogPostResponse incrementViewCount(String slug) {
        BlogPost post = blogPostRepository.findBySlugAndDeletedAtIsNull(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with slug: " + slug));
        post.setViewCount(post.getViewCount() + 1);
        blogPostRepository.save(post);
        return mapToResponse(post);
    }

    @Transactional(readOnly = true)
    public PageResponse<BlogPostResponse> searchPosts(String search, Pageable pageable) {
        Page<BlogPost> posts = blogPostRepository.searchPublishedPosts(BlogStatus.PUBLISHED, search, pageable);
        return mapToPageResponse(posts);
    }

    @Transactional(readOnly = true)
    public PageResponse<BlogPostResponse> getPostsByTag(String tag, Pageable pageable) {
        Page<BlogPost> posts = blogPostRepository.findByStatusAndTag(BlogStatus.PUBLISHED, tag, pageable);
        return mapToPageResponse(posts);
    }

    @Transactional(readOnly = true)
    public List<BlogPostResponse> getFeaturedPosts(int limit) {
        List<BlogPost> posts = blogPostRepository.findFeaturedPosts(Pageable.ofSize(limit));
        return posts.stream().map(this::mapToResponse).collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<String> getAllTags() {
        return blogPostRepository.findAllPublishedTags();
    }

    @Transactional
    public BlogPostResponse createPost(BlogPostRequest request, UUID authorId) {
        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + authorId));

        BlogPost post = new BlogPost();
        post.setTitle(request.getTitle());
        post.setSlug(generateSlug(request.getTitle()));
        post.setExcerpt(request.getExcerpt());
        post.setContent(request.getContent());
        post.setFeaturedImageUrl(request.getFeaturedImageUrl());
        post.setAuthor(author);
        post.setStatus(request.getStatus() != null ? request.getStatus() : BlogStatus.DRAFT);
        post.setTags(request.getTags());
        post.setIsFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false);
        post.setMetaTitle(request.getMetaTitle());
        post.setMetaDescription(request.getMetaDescription());
        post.setReadingTimeMinutes(request.getReadingTimeMinutes());

        if (post.getStatus() == BlogStatus.PUBLISHED && post.getPublishedAt() == null) {
            post.setPublishedAt(LocalDateTime.now());
        }

        BlogPost savedPost = blogPostRepository.save(post);
        return mapToResponse(savedPost);
    }

    @Transactional
    public BlogPostResponse updatePost(Long id, BlogPostRequest request) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with id: " + id));

        post.setTitle(request.getTitle());
        post.setSlug(generateSlug(request.getTitle()));
        post.setExcerpt(request.getExcerpt());
        post.setContent(request.getContent());
        post.setFeaturedImageUrl(request.getFeaturedImageUrl());
        post.setTags(request.getTags());
        post.setIsFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false);
        post.setMetaTitle(request.getMetaTitle());
        post.setMetaDescription(request.getMetaDescription());
        post.setReadingTimeMinutes(request.getReadingTimeMinutes());

        if (request.getStatus() != null && request.getStatus() != post.getStatus()) {
            post.setStatus(request.getStatus());
            if (request.getStatus() == BlogStatus.PUBLISHED && post.getPublishedAt() == null) {
                post.setPublishedAt(LocalDateTime.now());
            }
        }

        BlogPost updatedPost = blogPostRepository.save(post);
        return mapToResponse(updatedPost);
    }

    @Transactional
    public void deletePost(Long id) {
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Blog post not found with id: " + id));
        post.setDeletedAt(LocalDateTime.now());
        blogPostRepository.save(post);
    }

    private String generateSlug(String title) {
        String slug = title.toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .replaceAll("^-|-$", "");
        
        // Ensure uniqueness
        String baseSlug = slug;
        int counter = 1;
        while (blogPostRepository.findBySlugAndDeletedAtIsNull(slug).isPresent()) {
            slug = baseSlug + "-" + counter++;
        }
        
        return slug;
    }

    public BlogPostResponse mapToResponse(BlogPost post) {
        return BlogPostResponse.builder()
                .id(post.getId())
                .title(post.getTitle())
                .slug(post.getSlug())
                .excerpt(post.getExcerpt())
                .content(post.getContent())
                .featuredImageUrl(post.getFeaturedImageUrl())
                .author(BlogPostResponse.AuthorInfo.builder()
                        .id(post.getAuthor().getId().toString())
                        .firstName(post.getAuthor().getFirstName())
                        .lastName(post.getAuthor().getLastName())
                        .profileImageUrl(post.getAuthor().getProfileImageUrl())
                        .build())
                .status(post.getStatus())
                .publishedAt(post.getPublishedAt())
                .viewCount(post.getViewCount())
                .readingTimeMinutes(post.getReadingTimeMinutes())
                .tags(post.getTags())
                .metaTitle(post.getMetaTitle())
                .metaDescription(post.getMetaDescription())
                .isFeatured(post.getIsFeatured())
                .createdAt(post.getCreatedAt())
                .updatedAt(post.getUpdatedAt())
                .build();
    }

    private PageResponse<BlogPostResponse> mapToPageResponse(Page<BlogPost> page) {
        List<BlogPostResponse> content = page.getContent().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());

        return PageResponse.<BlogPostResponse>builder()
                .data(content)
                .meta(PageResponse.Meta.builder()
                        .pagination(PageResponse.Pagination.builder()
                                .page(page.getNumber())
                                .size(page.getSize())
                                .totalElements(page.getTotalElements())
                                .totalPages(page.getTotalPages())
                                .hasNext(page.hasNext())
                                .hasPrevious(page.hasPrevious())
                                .build())
                        .build())
                .build();
    }
}
