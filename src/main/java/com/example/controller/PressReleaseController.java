package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.common.PageResponse;
import com.example.dto.press.PressReleaseResponse;
import com.example.service.PressReleaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/press")
@RequiredArgsConstructor
@Tag(name = "Press Releases", description = "Press release APIs")
public class PressReleaseController {
    
    private final PressReleaseService pressReleaseService;
    
    @GetMapping
    @Operation(summary = "Get all published press releases")
    public ResponseEntity<ApiResponse<PageResponse<PressReleaseResponse>>> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size,
            @RequestParam(defaultValue = "releaseDate") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir
    ) {
        PageResponse<PressReleaseResponse> releases = pressReleaseService.getAllPublished(page, size, sortBy, sortDir);
        return ResponseEntity.ok(ApiResponse.success(releases));
    }
    
    @GetMapping("/category/{category}")
    @Operation(summary = "Get press releases by category")
    public ResponseEntity<ApiResponse<PageResponse<PressReleaseResponse>>> getByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        PageResponse<PressReleaseResponse> releases = pressReleaseService.getByCategory(category, page, size);
        return ResponseEntity.ok(ApiResponse.success(releases));
    }
    
    @GetMapping("/search")
    @Operation(summary = "Search press releases")
    public ResponseEntity<ApiResponse<PageResponse<PressReleaseResponse>>> search(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        PageResponse<PressReleaseResponse> releases = pressReleaseService.search(q, page, size);
        return ResponseEntity.ok(ApiResponse.success(releases));
    }
    
    @GetMapping("/{slug}")
    @Operation(summary = "Get press release by slug")
    public ResponseEntity<ApiResponse<PressReleaseResponse>> getBySlug(@PathVariable String slug) {
        PressReleaseResponse release = pressReleaseService.getBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(release));
    }
    
    @PostMapping("/{slug}/view")
    @Operation(summary = "Increment press release view count")
    public ResponseEntity<ApiResponse<Void>> incrementView(@PathVariable String slug) {
        pressReleaseService.incrementView(slug);
        return ResponseEntity.ok(ApiResponse.success(null));
    }
    
    @GetMapping("/categories")
    @Operation(summary = "Get all press release categories")
    public ResponseEntity<ApiResponse<List<String>>> getCategories() {
        List<String> categories = pressReleaseService.getAllCategories();
        return ResponseEntity.ok(ApiResponse.success(categories));
    }
}
