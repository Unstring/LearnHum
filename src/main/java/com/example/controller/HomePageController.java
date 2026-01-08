package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.home.HomePageResponse;
import com.example.service.HomePageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/home")
@RequiredArgsConstructor
@Tag(name = "Home Page", description = "Home page data APIs")
public class HomePageController {
    
    private final HomePageService homePageService;
    
    @GetMapping
    @Operation(summary = "Get home page data", description = "Returns featured courses, latest blogs, press releases, and statistics")
    public ResponseEntity<ApiResponse<HomePageResponse>> getHomePageData() {
        HomePageResponse data = homePageService.getHomePageData();
        return ResponseEntity.ok(ApiResponse.success(data));
    }
}
