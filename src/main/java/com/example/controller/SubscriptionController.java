package com.example.controller;

import com.example.dto.common.ApiResponse;
import com.example.dto.subscription.SubscriptionPlanResponse;
import com.example.dto.subscription.SubscriptionResponse;
import com.example.security.UserPrincipal;
import com.example.service.SubscriptionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/subscriptions")
@RequiredArgsConstructor
@Tag(name = "Subscriptions", description = "Subscription management endpoints")
public class SubscriptionController {

    private final SubscriptionService subscriptionService;

    // ==================== PLANS ====================
    @GetMapping("/plans/list")
    @Operation(summary = "List all active subscription plans")
    public ResponseEntity<ApiResponse<List<SubscriptionPlanResponse>>> listPlans() {
        List<SubscriptionPlanResponse> plans = subscriptionService.getActivePlans();
        return ResponseEntity.ok(ApiResponse.success(plans));
    }

    @GetMapping("/plans/fetch/{slug}")
    @Operation(summary = "Fetch plan by slug")
    public ResponseEntity<ApiResponse<SubscriptionPlanResponse>> fetchPlan(@PathVariable String slug) {
        SubscriptionPlanResponse plan = subscriptionService.getPlanBySlug(slug);
        return ResponseEntity.ok(ApiResponse.success(plan));
    }

    // ==================== SUBSCRIPTIONS ====================
    @GetMapping("/fetch/my")
    @Operation(summary = "Fetch my active subscription")
    public ResponseEntity<ApiResponse<SubscriptionResponse>> fetchMySubscription(
            @AuthenticationPrincipal UserPrincipal principal) {
        SubscriptionResponse response = subscriptionService.getActiveSubscription(principal);
        return ResponseEntity.ok(ApiResponse.success(response));
    }

    @GetMapping("/list/my")
    @Operation(summary = "List my subscription history")
    public ResponseEntity<ApiResponse<List<SubscriptionResponse>>> listMySubscriptions(
            @AuthenticationPrincipal UserPrincipal principal) {
        List<SubscriptionResponse> subscriptions = subscriptionService.getUserSubscriptions(principal);
        return ResponseEntity.ok(ApiResponse.success(subscriptions));
    }

    // ==================== CREATE (Subscribe) ====================
    @PostMapping("/create/{planId}")
    @Operation(summary = "Subscribe to a plan")
    public ResponseEntity<ApiResponse<SubscriptionResponse>> create(
            @PathVariable UUID planId,
            @AuthenticationPrincipal UserPrincipal principal) {
        SubscriptionResponse response = subscriptionService.subscribe(planId, principal);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.created(response, "Subscribed successfully"));
    }

    // ==================== UPDATE (Cancel) ====================
    @PutMapping("/cancel/{subscriptionId}")
    @Operation(summary = "Cancel subscription")
    public ResponseEntity<ApiResponse<SubscriptionResponse>> cancel(
            @PathVariable UUID subscriptionId,
            @RequestParam(required = false) String reason,
            @AuthenticationPrincipal UserPrincipal principal) {
        SubscriptionResponse response = subscriptionService.cancelSubscription(subscriptionId, reason, principal);
        return ResponseEntity.ok(ApiResponse.success(response, "Subscription cancelled"));
    }
}
