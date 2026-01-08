package com.example.service;

import com.example.dto.common.PageResponse;
import com.example.dto.help.*;
import com.example.entity.HelpArticle;
import com.example.entity.HelpCategory;
import com.example.entity.User;
import com.example.repository.HelpArticleRepository;
import com.example.repository.HelpCategoryRepository;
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
public class HelpService {
    
    private final HelpArticleRepository articleRepository;
    private final HelpCategoryRepository categoryRepository;
    private final UserRepository userRepository;
    
    // Public methods (for all users)
    public List<HelpCategoryResponse> getAllCategories() {
        return categoryRepository.findAllActive().stream()
                .map(this::mapToCategoryResponse)
                .collect(Collectors.toList());
    }
    
    public HelpCategoryResponse getCategoryBySlug(String slug) {
        HelpCategory category = categoryRepository.findBySlugAndActive(slug)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        return mapToCategoryResponse(category);
    }
    
    public PageResponse<HelpArticleResponse> getAllArticles(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("displayOrder").ascending()
                .and(Sort.by("createdAt").descending()));
        Page<HelpArticle> articlesPage = articleRepository.findAllPublished(pageable);
        return mapToPageResponse(articlesPage);
    }
    
    public PageResponse<HelpArticleResponse> getArticlesByCategory(Long categoryId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("displayOrder").ascending()
                .and(Sort.by("createdAt").descending()));
        Page<HelpArticle> articlesPage = articleRepository.findByCategoryAndPublished(categoryId, pageable);
        return mapToPageResponse(articlesPage);
    }
    
    public PageResponse<HelpArticleResponse> searchArticles(String query, int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<HelpArticle> articlesPage = articleRepository.searchPublishedArticles(query, pageable);
        return mapToPageResponse(articlesPage);
    }
    
    public HelpArticleResponse getArticleBySlug(String slug) {
        HelpArticle article = articleRepository.findBySlugAndPublished(slug)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        return mapToArticleResponse(article);
    }
    
    public List<HelpArticleResponse> getFeaturedArticles(int limit) {
        Pageable pageable = PageRequest.of(0, limit);
        return articleRepository.findFeaturedArticles(pageable).stream()
                .map(this::mapToArticleResponse)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public void incrementArticleView(String slug) {
        HelpArticle article = articleRepository.findBySlugAndPublished(slug)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        article.setViewCount(article.getViewCount() + 1);
        articleRepository.save(article);
    }
    
    @Transactional
    public void markArticleHelpful(String slug, boolean helpful) {
        HelpArticle article = articleRepository.findBySlugAndPublished(slug)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        if (helpful) {
            article.setHelpfulCount(article.getHelpfulCount() + 1);
        } else {
            article.setNotHelpfulCount(article.getNotHelpfulCount() + 1);
        }
        articleRepository.save(article);
    }
    
    // Admin methods (for super admin only)
    public PageResponse<HelpArticleResponse> getAllArticlesForAdmin(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
        Page<HelpArticle> articlesPage = articleRepository.findAllForAdmin(pageable);
        return mapToPageResponse(articlesPage);
    }
    
    public HelpArticleResponse getArticleBySlugForAdmin(String slug) {
        HelpArticle article = articleRepository.findBySlugForAdmin(slug)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        return mapToArticleResponse(article);
    }
    
    @Transactional
    public HelpArticleResponse createArticle(HelpArticleRequest request, UUID authorId) {
        User author = userRepository.findById(authorId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        HelpCategory category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        HelpArticle article = new HelpArticle();
        article.setTitle(request.getTitle());
        article.setSlug(generateSlug(request.getTitle()));
        article.setContent(request.getContent());
        article.setExcerpt(request.getExcerpt());
        article.setCategory(category);
        article.setIcon(request.getIcon());
        article.setDisplayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0);
        article.setIsPublished(request.getIsPublished() != null ? request.getIsPublished() : true);
        article.setIsFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : false);
        article.setViewCount(0);
        article.setHelpfulCount(0);
        article.setNotHelpfulCount(0);
        article.setAuthor(author);
        
        article = articleRepository.save(article);
        
        // Update category count
        category.setArticleCount(category.getArticleCount() + 1);
        categoryRepository.save(category);
        
        return mapToArticleResponse(article);
    }
    
    @Transactional
    public HelpArticleResponse updateArticle(Long id, HelpArticleRequest request) {
        HelpArticle article = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        
        HelpCategory newCategory = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        // Update category counts if category changed
        if (!article.getCategory().getId().equals(newCategory.getId())) {
            HelpCategory oldCategory = article.getCategory();
            oldCategory.setArticleCount(Math.max(0, oldCategory.getArticleCount() - 1));
            categoryRepository.save(oldCategory);
            
            newCategory.setArticleCount(newCategory.getArticleCount() + 1);
            categoryRepository.save(newCategory);
        }
        
        article.setTitle(request.getTitle());
        article.setSlug(generateSlug(request.getTitle()));
        article.setContent(request.getContent());
        article.setExcerpt(request.getExcerpt());
        article.setCategory(newCategory);
        article.setIcon(request.getIcon());
        article.setDisplayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : article.getDisplayOrder());
        article.setIsPublished(request.getIsPublished() != null ? request.getIsPublished() : article.getIsPublished());
        article.setIsFeatured(request.getIsFeatured() != null ? request.getIsFeatured() : article.getIsFeatured());
        
        article = articleRepository.save(article);
        return mapToArticleResponse(article);
    }
    
    @Transactional
    public void deleteArticle(Long id) {
        HelpArticle article = articleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Article not found"));
        article.setDeletedAt(LocalDateTime.now());
        articleRepository.save(article);
        
        // Update category count
        HelpCategory category = article.getCategory();
        category.setArticleCount(Math.max(0, category.getArticleCount() - 1));
        categoryRepository.save(category);
    }
    
    @Transactional
    public HelpCategoryResponse createCategory(HelpCategoryRequest request) {
        HelpCategory category = new HelpCategory();
        category.setName(request.getName());
        category.setSlug(generateCategorySlug(request.getName()));
        category.setDescription(request.getDescription());
        category.setIcon(request.getIcon());
        category.setColor(request.getColor());
        category.setDisplayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : 0);
        category.setIsActive(request.getIsActive() != null ? request.getIsActive() : true);
        category.setArticleCount(0);
        
        category = categoryRepository.save(category);
        return mapToCategoryResponse(category);
    }
    
    @Transactional
    public HelpCategoryResponse updateCategory(Long id, HelpCategoryRequest request) {
        HelpCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        
        category.setName(request.getName());
        category.setSlug(generateCategorySlug(request.getName()));
        category.setDescription(request.getDescription());
        category.setIcon(request.getIcon());
        category.setColor(request.getColor());
        category.setDisplayOrder(request.getDisplayOrder() != null ? request.getDisplayOrder() : category.getDisplayOrder());
        category.setIsActive(request.getIsActive() != null ? request.getIsActive() : category.getIsActive());
        
        category = categoryRepository.save(category);
        return mapToCategoryResponse(category);
    }
    
    @Transactional
    public void deleteCategory(Long id) {
        HelpCategory category = categoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Category not found"));
        categoryRepository.delete(category);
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
        while (articleRepository.findBySlugForAdmin(slug).isPresent()) {
            slug = baseSlug + "-" + counter++;
        }
        
        return slug;
    }
    
    private String generateCategorySlug(String name) {
        String slug = name.toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .trim();
        
        // Ensure uniqueness
        String baseSlug = slug;
        int counter = 1;
        while (categoryRepository.findBySlugAndActive(slug).isPresent()) {
            slug = baseSlug + "-" + counter++;
        }
        
        return slug;
    }
    
    private PageResponse<HelpArticleResponse> mapToPageResponse(Page<HelpArticle> page) {
        List<HelpArticleResponse> content = page.getContent().stream()
                .map(this::mapToArticleResponse)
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
        
        PageResponse<HelpArticleResponse> response = new PageResponse<>();
        response.setData(content);
        response.setMeta(meta);
        
        return response;
    }
    
    private HelpArticleResponse mapToArticleResponse(HelpArticle article) {
        HelpArticleResponse.AuthorInfo authorInfo = null;
        if (article.getAuthor() != null) {
            authorInfo = HelpArticleResponse.AuthorInfo.builder()
                    .id(article.getAuthor().getId())
                    .firstName(article.getAuthor().getFirstName())
                    .lastName(article.getAuthor().getLastName())
                    .profileImageUrl(article.getAuthor().getProfileImageUrl())
                    .build();
        }
        
        return HelpArticleResponse.builder()
                .id(article.getId())
                .title(article.getTitle())
                .slug(article.getSlug())
                .content(article.getContent())
                .excerpt(article.getExcerpt())
                .category(mapToCategoryResponse(article.getCategory()))
                .icon(article.getIcon())
                .displayOrder(article.getDisplayOrder())
                .isPublished(article.getIsPublished())
                .isFeatured(article.getIsFeatured())
                .viewCount(article.getViewCount())
                .helpfulCount(article.getHelpfulCount())
                .notHelpfulCount(article.getNotHelpfulCount())
                .author(authorInfo)
                .createdAt(article.getCreatedAt())
                .updatedAt(article.getUpdatedAt())
                .build();
    }
    
    private HelpCategoryResponse mapToCategoryResponse(HelpCategory category) {
        return HelpCategoryResponse.builder()
                .id(category.getId())
                .name(category.getName())
                .slug(category.getSlug())
                .description(category.getDescription())
                .icon(category.getIcon())
                .color(category.getColor())
                .displayOrder(category.getDisplayOrder())
                .isActive(category.getIsActive())
                .articleCount(category.getArticleCount())
                .createdAt(category.getCreatedAt())
                .updatedAt(category.getUpdatedAt())
                .build();
    }
}
