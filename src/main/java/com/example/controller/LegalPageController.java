package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.legal.LegalPageResponse;
import com.example.entity.LegalPage;
import com.example.service.LegalPageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/legal")
@RequiredArgsConstructor
@Tag(name = "Legal Pages", description = "Legal pages APIs")
public class LegalPageController {
    
    private final LegalPageService legalPageService;
    
    @GetMapping("/terms")
    @Operation(summary = "Get Terms of Service")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getTerms() {
        LegalPageResponse page = legalPageService.getByPageType(LegalPage.PageType.TERMS_OF_SERVICE);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
    
    @GetMapping("/privacy")
    @Operation(summary = "Get Privacy Policy")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getPrivacy() {
        LegalPageResponse page = legalPageService.getByPageType(LegalPage.PageType.PRIVACY_POLICY);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
    
    @GetMapping("/cookies")
    @Operation(summary = "Get Cookie Policy")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getCookies() {
        LegalPageResponse page = legalPageService.getByPageType(LegalPage.PageType.COOKIE_POLICY);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
    
    @GetMapping("/refunds")
    @Operation(summary = "Get Refund Policy")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getRefunds() {
        LegalPageResponse page = legalPageService.getByPageType(LegalPage.PageType.REFUND_POLICY);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
    
    @GetMapping("/accessibility")
    @Operation(summary = "Get Accessibility Statement")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getAccessibility() {
        LegalPageResponse page = legalPageService.getByPageType(LegalPage.PageType.ACCESSIBILITY_STATEMENT);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
    
    @GetMapping("/{slug}")
    @Operation(summary = "Get legal page by slug")
    public ResponseEntity<ApiResponse<LegalPageResponse>> getBySlug(@PathVariable String slug) {
        LegalPageResponse page = legalPageService.getBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(page));
    }
}
