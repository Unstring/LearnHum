package com.example.aspect;

import com.example.entity.enums.AuditAction;
import com.example.security.UserPrincipal;
import com.example.service.AuditService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.Around;
import org.aspectj.lang.annotation.Aspect;
import org.aspectj.lang.reflect.MethodSignature;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;
import java.util.UUID;

@Aspect
@Component
@RequiredArgsConstructor
@Slf4j
public class AuditAspect {

    private final AuditService auditService;

    @Around("@annotation(auditable)")
    public Object auditMethod(ProceedingJoinPoint joinPoint, Auditable auditable) throws Throwable {
        UserPrincipal principal = getCurrentUser();
        if (principal == null) {
            return joinPoint.proceed();
        }

        long startTime = System.currentTimeMillis();
        Object result = null;
        boolean success = true;
        String errorMessage = null;

        try {
            result = joinPoint.proceed();
            return result;
        } catch (Exception e) {
            success = false;
            errorMessage = e.getMessage();
            throw e;
        } finally {
            try {
                // Extract resource info from method parameters or result
                UUID resourceId = extractResourceId(joinPoint, result);
                String resourceName = extractResourceName(joinPoint, result);

                if (auditable.systemLevel()) {
                    auditService.logSystemAction(
                            principal,
                            auditable.action(),
                            auditable.resourceType(),
                            resourceId,
                            resourceName,
                            null,
                            result,
                            success,
                            errorMessage
                    );
                }

                // Organization-level logging would need organization context
                // which should be passed explicitly or extracted from parameters

            } catch (Exception e) {
                log.error("Failed to create audit log", e);
            }
        }
    }

    private UserPrincipal getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth != null && auth.getPrincipal() instanceof UserPrincipal) {
            return (UserPrincipal) auth.getPrincipal();
        }
        return null;
    }

    private UUID extractResourceId(ProceedingJoinPoint joinPoint, Object result) {
        // Try to extract from method parameters
        Object[] args = joinPoint.getArgs();
        for (Object arg : args) {
            if (arg instanceof UUID) {
                return (UUID) arg;
            }
        }

        // Try to extract from result using reflection
        if (result != null) {
            try {
                var method = result.getClass().getMethod("getId");
                Object id = method.invoke(result);
                if (id instanceof UUID) {
                    return (UUID) id;
                }
            } catch (Exception ignored) {}
        }

        return null;
    }

    private String extractResourceName(ProceedingJoinPoint joinPoint, Object result) {
        if (result != null) {
            try {
                // Try common name methods
                for (String methodName : new String[]{"getName", "getTitle", "getEmail", "getSlug"}) {
                    try {
                        var method = result.getClass().getMethod(methodName);
                        Object name = method.invoke(result);
                        if (name != null) {
                            return name.toString();
                        }
                    } catch (NoSuchMethodException ignored) {}
                }
            } catch (Exception ignored) {}
        }
        return null;
    }

    // Annotation for marking methods to be audited
    @Target(ElementType.METHOD)
    @Retention(RetentionPolicy.RUNTIME)
    public @interface Auditable {
        AuditAction action();
        String resourceType();
        boolean systemLevel() default false;
    }
}
