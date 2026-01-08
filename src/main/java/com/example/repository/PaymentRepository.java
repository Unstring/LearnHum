package com.example.repository;

import com.example.entity.Payment;
import com.example.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, UUID> {
    Page<Payment> findByUser(User user, Pageable pageable);
    Optional<Payment> findByTransactionId(String transactionId);
    Optional<Payment> findByExternalPaymentId(String externalPaymentId);
}
