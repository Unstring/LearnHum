package com.example.repository;

import com.example.entity.Subscription;
import com.example.entity.User;
import com.example.entity.enums.SubscriptionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface SubscriptionRepository extends JpaRepository<Subscription, UUID> {
    Optional<Subscription> findByUserAndStatus(User user, SubscriptionStatus status);
    List<Subscription> findByUser(User user);
    List<Subscription> findByUserOrderByCreatedAtDesc(User user);
    
    @Query("SELECT s FROM Subscription s WHERE s.user = :user AND s.status IN ('ACTIVE', 'TRIALING') AND s.endDate > :now")
    Optional<Subscription> findActiveSubscription(User user, LocalDateTime now);
    
    @Query("SELECT s FROM Subscription s WHERE s.status = 'ACTIVE' AND s.endDate < :now")
    List<Subscription> findExpiredSubscriptions(LocalDateTime now);
}
