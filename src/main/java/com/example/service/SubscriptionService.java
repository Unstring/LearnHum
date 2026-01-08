package com.example.service;

import com.example.dto.subscription.SubscriptionPlanResponse;
import com.example.dto.subscription.SubscriptionResponse;
import com.example.entity.Subscription;
import com.example.entity.SubscriptionPlan;
import com.example.entity.User;
import com.example.entity.enums.SubscriptionStatus;
import com.example.exception.BadRequestException;
import com.example.exception.ResourceNotFoundException;
import com.example.repository.SubscriptionPlanRepository;
import com.example.repository.SubscriptionRepository;
import com.example.repository.UserRepository;
import com.example.security.UserPrincipal;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class SubscriptionService {

    private final SubscriptionRepository subscriptionRepository;
    private final SubscriptionPlanRepository planRepository;
    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<SubscriptionPlanResponse> getActivePlans() {
        return planRepository.findByActiveTrueOrderByDisplayOrder().stream()
                .map(this::mapPlanToResponse)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public SubscriptionPlanResponse getPlanBySlug(String slug) {
        SubscriptionPlan plan = planRepository.findBySlug(slug)
                .orElseThrow(() -> new ResourceNotFoundException("Plan", "slug", slug));
        return mapPlanToResponse(plan);
    }

    @Transactional
    public SubscriptionResponse subscribe(UUID planId, UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        SubscriptionPlan plan = planRepository.findById(planId)
                .orElseThrow(() -> new ResourceNotFoundException("Plan", "id", planId));

        Optional<Subscription> existingActive = subscriptionRepository
                .findActiveSubscription(user, LocalDateTime.now());

        if (existingActive.isPresent()) {
            throw new BadRequestException("You already have an active subscription");
        }

        LocalDateTime startDate = LocalDateTime.now();
        LocalDateTime endDate = startDate.plusDays(plan.getDurationDays());
        LocalDateTime trialEndDate = plan.getTrialDays() > 0 
                ? startDate.plusDays(plan.getTrialDays()) 
                : null;

        Subscription subscription = Subscription.builder()
                .user(user)
                .plan(plan)
                .status(plan.getTrialDays() > 0 ? SubscriptionStatus.TRIALING : SubscriptionStatus.ACTIVE)
                .startDate(startDate)
                .endDate(endDate)
                .trialEndDate(trialEndDate)
                .autoRenew(true)
                .build();

        subscription = subscriptionRepository.save(subscription);
        log.info("User {} subscribed to plan {}", user.getEmail(), plan.getName());

        return mapToResponse(subscription);
    }

    @Transactional
    public SubscriptionResponse cancelSubscription(UUID subscriptionId, String reason, UserPrincipal principal) {
        Subscription subscription = subscriptionRepository.findById(subscriptionId)
                .orElseThrow(() -> new ResourceNotFoundException("Subscription", "id", subscriptionId));

        if (!subscription.getUser().getId().equals(principal.getId())) {
            throw new BadRequestException("Cannot cancel another user's subscription");
        }

        subscription.setStatus(SubscriptionStatus.CANCELLED);
        subscription.setCancelledAt(LocalDateTime.now());
        subscription.setCancellationReason(reason);
        subscription.setAutoRenew(false);

        subscription = subscriptionRepository.save(subscription);
        log.info("Subscription {} cancelled", subscriptionId);

        return mapToResponse(subscription);
    }

    @Transactional(readOnly = true)
    public SubscriptionResponse getActiveSubscription(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        Subscription subscription = subscriptionRepository.findActiveSubscription(user, LocalDateTime.now())
                .orElse(null);
        
        return subscription != null ? mapToResponse(subscription) : null;
    }

    @Transactional(readOnly = true)
    public List<SubscriptionResponse> getUserSubscriptions(UserPrincipal principal) {
        User user = userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));

        return subscriptionRepository.findByUserOrderByCreatedAtDesc(user).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Scheduled(cron = "0 0 * * * *")
    @Transactional
    public void processExpiredSubscriptions() {
        List<Subscription> expired = subscriptionRepository.findExpiredSubscriptions(LocalDateTime.now());

        for (Subscription subscription : expired) {
            subscription.setStatus(SubscriptionStatus.EXPIRED);
            subscriptionRepository.save(subscription);
            log.info("Subscription {} expired", subscription.getId());
        }
    }

    private SubscriptionPlanResponse mapPlanToResponse(SubscriptionPlan plan) {
        return SubscriptionPlanResponse.builder()
                .id(plan.getId())
                .name(plan.getName())
                .slug(plan.getSlug())
                .description(plan.getDescription())
                .price(plan.getPrice())
                .durationDays(plan.getDurationDays())
                .trialDays(plan.getTrialDays())
                .featured(plan.isFeatured())
                .features(plan.getFeatures())
                .maxCourses(plan.getMaxCourses())
                .unlimitedAccess(plan.isUnlimitedAccess())
                .build();
    }

    private SubscriptionResponse mapToResponse(Subscription subscription) {
        return SubscriptionResponse.builder()
                .id(subscription.getId())
                .status(subscription.getStatus())
                .startDate(subscription.getStartDate())
                .endDate(subscription.getEndDate())
                .trialEndDate(subscription.getTrialEndDate())
                .cancelledAt(subscription.getCancelledAt())
                .cancellationReason(subscription.getCancellationReason())
                .autoRenew(subscription.isAutoRenew())
                .plan(SubscriptionResponse.PlanInfo.builder()
                        .id(subscription.getPlan().getId())
                        .name(subscription.getPlan().getName())
                        .slug(subscription.getPlan().getSlug())
                        .build())
                .build();
    }
}
