package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.docs.DocumentationResponse;
import com.example.service.DocumentationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/docs")
@RequiredArgsConstructor
@Tag(name = "Documentation", description = "Documentation management APIs")
public class DocumentationController {
    
    private final DocumentationService documentationService;
    
    @GetMapping
    @Operation(summary = "Get all published documentation sections")
    public ResponseEntity<ApiResponse<List<DocumentationResponse>>> getAllPublished() {
        List<DocumentationResponse> docs = documentationService.getAllPublished();
        return ResponseEntity.ok(ApiResponse.success(docs));
    }
    
    @GetMapping("/{sectionKey}")
    @Operation(summary = "Get documentation by section key")
    public ResponseEntity<ApiResponse<DocumentationResponse>> getBySectionKey(@PathVariable String sectionKey) {
        DocumentationResponse doc = documentationService.getBySectionKey(sectionKey);
        return ResponseEntity.ok(ApiResponse.success(doc));
    }
}
