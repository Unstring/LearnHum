package com.example.config;

import com.example.entity.Permission;
import com.example.entity.Role;
import com.example.entity.SubscriptionPlan;
import com.example.entity.User;
import com.example.entity.enums.RoleType;
import com.example.repository.PermissionRepository;
import com.example.repository.RoleRepository;
import com.example.repository.SubscriptionPlanRepository;
import com.example.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final PermissionRepository permissionRepository;
    private final UserRepository userRepository;
    private final SubscriptionPlanRepository planRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        initializePermissions();
        initializeRoles();
        initializeAdminUser();
        initializeSubscriptionPlans();
        log.info("Data initialization completed");
    }

    private void initializePermissions() {
        List<Permission> permissions = Arrays.asList(
            // Course permissions
            createPermission("course:create", "Create courses", "course", "create", "Courses", 1),
            createPermission("course:read", "Read courses", "course", "read", "Courses", 2),
            createPermission("course:update", "Update courses", "course", "update", "Courses", 3),
            createPermission("course:delete", "Delete courses", "course", "delete", "Courses", 4),
            createPermission("course:publish", "Publish courses", "course", "publish", "Courses", 5),
            createPermission("course:archive", "Archive courses", "course", "archive", "Courses", 6),
            
            // User permissions
            createPermission("user:create", "Create users", "user", "create", "Users", 1),
            createPermission("user:read", "Read users", "user", "read", "Users", 2),
            createPermission("user:update", "Update users", "user", "update", "Users", 3),
            createPermission("user:delete", "Delete users", "user", "delete", "Users", 4),
            createPermission("user:ban", "Ban users", "user", "ban", "Users", 5),
            
            // Role permissions
            createPermission("role:create", "Create roles", "role", "create", "Roles", 1),
            createPermission("role:read", "Read roles", "role", "read", "Roles", 2),
            createPermission("role:update", "Update roles", "role", "update", "Roles", 3),
            createPermission("role:delete", "Delete roles", "role", "delete", "Roles", 4),
            createPermission("role:assign", "Assign roles to users", "role", "assign", "Roles", 5),
            
            // Organization permissions
            createPermission("organization:create", "Create organizations", "organization", "create", "Organizations", 1),
            createPermission("organization:read", "Read organizations", "organization", "read", "Organizations", 2),
            createPermission("organization:update", "Update organizations", "organization", "update", "Organizations", 3),
            createPermission("organization:delete", "Delete organizations", "organization", "delete", "Organizations", 4),
            createPermission("organization:manage_members", "Manage organization members", "organization", "manage_members", "Organizations", 5),
            
            // Subscription permissions
            createPermission("subscription:read", "Read subscriptions", "subscription", "read", "Subscriptions", 1),
            createPermission("subscription:create", "Create subscriptions", "subscription", "create", "Subscriptions", 2),
            createPermission("subscription:cancel", "Cancel subscriptions", "subscription", "cancel", "Subscriptions", 3),
            createPermission("subscription:manage", "Manage all subscriptions", "subscription", "manage", "Subscriptions", 4),
            
            // Payment permissions
            createPermission("payment:read", "Read payments", "payment", "read", "Payments", 1),
            createPermission("payment:refund", "Refund payments", "payment", "refund", "Payments", 2),
            createPermission("payment:manage", "Manage payments", "payment", "manage", "Payments", 3),
            
            // Review permissions
            createPermission("review:create", "Create reviews", "review", "create", "Reviews", 1),
            createPermission("review:read", "Read reviews", "review", "read", "Reviews", 2),
            createPermission("review:update", "Update own reviews", "review", "update", "Reviews", 3),
            createPermission("review:delete", "Delete reviews", "review", "delete", "Reviews", 4),
            createPermission("review:moderate", "Moderate reviews", "review", "moderate", "Reviews", 5),
            
            // Category permissions
            createPermission("category:create", "Create categories", "category", "create", "Categories", 1),
            createPermission("category:read", "Read categories", "category", "read", "Categories", 2),
            createPermission("category:update", "Update categories", "category", "update", "Categories", 3),
            createPermission("category:delete", "Delete categories", "category", "delete", "Categories", 4),
            
            // Analytics permissions
            createPermission("analytics:read", "Read analytics", "analytics", "read", "Analytics", 1),
            createPermission("analytics:export", "Export analytics", "analytics", "export", "Analytics", 2),
            
            // Settings permissions
            createPermission("settings:read", "Read settings", "settings", "read", "Settings", 1),
            createPermission("settings:update", "Update settings", "settings", "update", "Settings", 2)
        );

        for (Permission permission : permissions) {
            if (!permissionRepository.existsByName(permission.getName())) {
                permissionRepository.save(permission);
            }
        }
    }

    private Permission createPermission(String name, String description, String resource, String action, String category, int displayOrder) {
        return Permission.builder()
                .name(name)
                .description(description)
                .resource(resource)
                .action(action)
                .category(category)
                .displayOrder(displayOrder)
                .active(true)
                .build();
    }

    private void initializeRoles() {
        Set<Permission> allPermissions = new HashSet<>(permissionRepository.findAll());

        // ADMIN - System administrator with all permissions
        if (roleRepository.findSystemRoleByName("ADMIN").isEmpty()) {
            roleRepository.save(Role.builder()
                    .name("ADMIN")
                    .description("System administrator with full access")
                    .type(RoleType.SYSTEM)
                    .permissions(allPermissions)
                    .priority(1000)
                    .editable(false)
                    .active(true)
                    .build());
        }

        // INSTRUCTOR - Can create and manage own courses
        Set<Permission> instructorPermissions = new HashSet<>();
        permissionRepository.findByName("course:create").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("course:read").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("course:update").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("course:publish").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("course:archive").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("review:read").ifPresent(instructorPermissions::add);
        permissionRepository.findByName("analytics:read").ifPresent(instructorPermissions::add);

        if (roleRepository.findSystemRoleByName("INSTRUCTOR").isEmpty()) {
            roleRepository.save(Role.builder()
                    .name("INSTRUCTOR")
                    .description("Course instructor - can create and manage courses")
                    .type(RoleType.SYSTEM)
                    .permissions(instructorPermissions)
                    .priority(500)
                    .editable(false)
                    .active(true)
                    .build());
        }

        // MODERATOR - Can moderate content
        Set<Permission> moderatorPermissions = new HashSet<>();
        permissionRepository.findByName("course:read").ifPresent(moderatorPermissions::add);
        permissionRepository.findByName("user:read").ifPresent(moderatorPermissions::add);
        permissionRepository.findByName("user:ban").ifPresent(moderatorPermissions::add);
        permissionRepository.findByName("review:read").ifPresent(moderatorPermissions::add);
        permissionRepository.findByName("review:moderate").ifPresent(moderatorPermissions::add);
        permissionRepository.findByName("review:delete").ifPresent(moderatorPermissions::add);

        if (roleRepository.findSystemRoleByName("MODERATOR").isEmpty()) {
            roleRepository.save(Role.builder()
                    .name("MODERATOR")
                    .description("Content moderator")
                    .type(RoleType.SYSTEM)
                    .permissions(moderatorPermissions)
                    .priority(300)
                    .editable(false)
                    .active(true)
                    .build());
        }

        // SUPPORT - Customer support
        Set<Permission> supportPermissions = new HashSet<>();
        permissionRepository.findByName("user:read").ifPresent(supportPermissions::add);
        permissionRepository.findByName("subscription:read").ifPresent(supportPermissions::add);
        permissionRepository.findByName("payment:read").ifPresent(supportPermissions::add);
        permissionRepository.findByName("payment:refund").ifPresent(supportPermissions::add);

        if (roleRepository.findSystemRoleByName("SUPPORT").isEmpty()) {
            roleRepository.save(Role.builder()
                    .name("SUPPORT")
                    .description("Customer support representative")
                    .type(RoleType.SYSTEM)
                    .permissions(supportPermissions)
                    .priority(200)
                    .editable(false)
                    .active(true)
                    .build());
        }

        // USER - Regular user
        Set<Permission> userPermissions = new HashSet<>();
        permissionRepository.findByName("course:read").ifPresent(userPermissions::add);
        permissionRepository.findByName("review:create").ifPresent(userPermissions::add);
        permissionRepository.findByName("review:read").ifPresent(userPermissions::add);
        permissionRepository.findByName("review:update").ifPresent(userPermissions::add);
        permissionRepository.findByName("subscription:read").ifPresent(userPermissions::add);
        permissionRepository.findByName("subscription:create").ifPresent(userPermissions::add);
        permissionRepository.findByName("subscription:cancel").ifPresent(userPermissions::add);
        permissionRepository.findByName("organization:create").ifPresent(userPermissions::add);
        permissionRepository.findByName("organization:read").ifPresent(userPermissions::add);

        if (roleRepository.findSystemRoleByName("USER").isEmpty()) {
            roleRepository.save(Role.builder()
                    .name("USER")
                    .description("Regular user")
                    .type(RoleType.SYSTEM)
                    .permissions(userPermissions)
                    .priority(100)
                    .editable(false)
                    .active(true)
                    .build());
        }
    }

    private void initializeAdminUser() {
        if (!userRepository.existsByEmail("admin@example.com")) {
            Role adminRole = roleRepository.findSystemRoleByName("ADMIN")
                    .orElseThrow(() -> new RuntimeException("Admin role not found"));

            User admin = User.builder()
                    .email("admin@example.com")
                    .password(passwordEncoder.encode("Admin@123"))
                    .firstName("System")
                    .lastName("Admin")
                    .emailVerified(true)
                    .enabled(true)
                    .roles(Set.of(adminRole))
                    .build();

            userRepository.save(admin);
            log.info("Admin user created: admin@example.com / Admin@123");
        }
    }

    private void initializeSubscriptionPlans() {
        if (planRepository.findBySlug("basic").isEmpty()) {
            planRepository.save(SubscriptionPlan.builder()
                    .name("Basic")
                    .slug("basic")
                    .description("Access to basic courses")
                    .price(new BigDecimal("9.99"))
                    .durationDays(30)
                    .trialDays(7)
                    .maxCourses(5)
                    .features(Arrays.asList(
                            "Access to 5 courses per month",
                            "Basic support",
                            "Mobile access"
                    ))
                    .displayOrder(1)
                    .active(true)
                    .build());
        }

        if (planRepository.findBySlug("pro").isEmpty()) {
            planRepository.save(SubscriptionPlan.builder()
                    .name("Pro")
                    .slug("pro")
                    .description("Unlimited access to all courses")
                    .price(new BigDecimal("29.99"))
                    .durationDays(30)
                    .trialDays(14)
                    .unlimitedAccess(true)
                    .featured(true)
                    .features(Arrays.asList(
                            "Unlimited course access",
                            "Priority support",
                            "Downloadable resources",
                            "Certificate of completion",
                            "Mobile access"
                    ))
                    .displayOrder(2)
                    .active(true)
                    .build());
        }

        if (planRepository.findBySlug("annual").isEmpty()) {
            planRepository.save(SubscriptionPlan.builder()
                    .name("Annual Pro")
                    .slug("annual")
                    .description("Best value - save 40%")
                    .price(new BigDecimal("199.99"))
                    .durationDays(365)
                    .trialDays(14)
                    .unlimitedAccess(true)
                    .features(Arrays.asList(
                            "Everything in Pro",
                            "40% savings",
                            "Exclusive content",
                            "1-on-1 mentoring session"
                    ))
                    .displayOrder(3)
                    .active(true)
                    .build());
        }
    }
}
