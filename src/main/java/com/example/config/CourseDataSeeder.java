package com.example.config;

import com.example.entity.*;
import com.example.entity.enums.CourseLevel;
import com.example.entity.enums.CourseStatus;
import com.example.entity.enums.PricingType;
import com.example.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.*;

@Component
@Order(2)
@RequiredArgsConstructor
@Slf4j
public class CourseDataSeeder implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final UserRepository userRepository;
    private final CourseRepository courseRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) {
        if (courseRepository.count() > 0) {
            log.info("Courses already seeded, skipping...");
            return;
        }

        log.info("Starting course data seeding...");
        
        // Create categories
        Map<String, Category> categories = createCategories();
        
        // Create instructors
        List<User> instructors = createInstructors();
        
        // Create courses
        createCourses(categories, instructors);
        
        log.info("Course data seeding completed");
    }

    private Map<String, Category> createCategories() {
        Map<String, Category> categories = new HashMap<>();
        
        String[][] categoryData = {
            {"Web Development", "web-development", "Learn to build modern websites and web applications", "1"},
            {"Mobile Development", "mobile-development", "Create mobile applications for iOS and Android", "2"},
            {"Data Science", "data-science", "Master data analysis, machine learning, and AI", "3"},
            {"Business", "business", "Business skills and entrepreneurship", "4"},
            {"Design", "design", "UI/UX and graphic design", "5"},
            {"Marketing", "marketing", "Digital marketing and growth strategies", "6"},
            {"Cloud Computing", "cloud-computing", "AWS, Azure, and cloud infrastructure", "7"},
            {"DevOps", "devops", "CI/CD, Docker, Kubernetes, and automation", "8"},
            {"Cybersecurity", "cybersecurity", "Security, ethical hacking, and privacy", "9"},
            {"Game Development", "game-development", "Create games with Unity, Unreal, and more", "10"},
            {"Blockchain", "blockchain", "Cryptocurrency, smart contracts, and Web3", "11"},
            {"Photography", "photography", "Photography and video production", "12"}
        };

        for (String[] data : categoryData) {
            if (categoryRepository.findBySlug(data[1]).isEmpty()) {
                Category category = Category.builder()
                        .name(data[0])
                        .slug(data[1])
                        .description(data[2])
                        .displayOrder(Integer.parseInt(data[3]))
                        .active(true)
                        .build();
                category = categoryRepository.save(category);
                categories.put(data[1], category);
                log.info("Created category: {}", data[0]);
            } else {
                categories.put(data[1], categoryRepository.findBySlug(data[1]).get());
            }
        }
        
        return categories;
    }

    private List<User> createInstructors() {
        List<User> instructors = new ArrayList<>();
        Role instructorRole = roleRepository.findSystemRoleByName("INSTRUCTOR")
                .orElseThrow(() -> new RuntimeException("Instructor role not found"));

        String[][] instructorData = {
            {"john.doe@example.com", "John", "Doe", "Full-stack developer with 10+ years experience"},
            {"jane.smith@example.com", "Jane", "Smith", "Mobile development expert and iOS specialist"},
            {"mike.johnson@example.com", "Mike", "Johnson", "Data scientist and ML engineer"},
            {"sarah.williams@example.com", "Sarah", "Williams", "UX/UI designer and creative director"},
            {"david.brown@example.com", "David", "Brown", "Cloud architect and DevOps specialist"},
            {"emily.davis@example.com", "Emily", "Davis", "Digital marketing strategist"},
            {"robert.miller@example.com", "Robert", "Miller", "Cybersecurity expert and ethical hacker"},
            {"lisa.wilson@example.com", "Lisa", "Wilson", "Business consultant and entrepreneur"},
            {"james.moore@example.com", "James", "Moore", "Game developer and Unity expert"},
            {"maria.taylor@example.com", "Maria", "Taylor", "Blockchain developer and Web3 specialist"}
        };

        for (String[] data : instructorData) {
            if (userRepository.findByEmail(data[0]).isEmpty()) {
                User instructor = User.builder()
                        .email(data[0])
                        .password(passwordEncoder.encode("Instructor@123"))
                        .firstName(data[1])
                        .lastName(data[2])
                        .bio(data[3])
                        .emailVerified(true)
                        .enabled(true)
                        .roles(Set.of(instructorRole))
                        .build();
                instructor = userRepository.save(instructor);
                instructors.add(instructor);
                log.info("Created instructor: {} {}", data[1], data[2]);
            } else {
                instructors.add(userRepository.findByEmail(data[0]).get());
            }
        }

        return instructors;
    }

    private void createCourses(Map<String, Category> categories, List<User> instructors) {
        Random random = new Random(42); // Fixed seed for consistency

        Object[][] courseData = {
            // Web Development
            {"Complete Web Development Bootcamp", "web-development", "Master HTML, CSS, JavaScript, React, Node.js", 
             "Learn web development from scratch with this comprehensive bootcamp covering frontend and backend", 
             CourseLevel.BEGINNER, 49.99, 29.99, 3600, true, "en"},
            {"Advanced React Patterns", "web-development", "Master advanced React concepts", 
             "Take your React skills to the next level with hooks, context, and performance optimization", 
             CourseLevel.ADVANCED, 79.99, 59.99, 1800, true, "en"},
            {"Node.js API Development", "web-development", "Build RESTful APIs with Node.js", 
             "Learn backend development with Node.js, Express, and MongoDB", 
             CourseLevel.INTERMEDIATE, 59.99, 39.99, 2400, false, "en"},
            {"Vue.js Complete Guide", "web-development", "Master Vue.js 3 and Composition API", 
             "Build modern web applications with Vue.js, Vuex, and Vue Router", 
             CourseLevel.INTERMEDIATE, 54.99, 34.99, 2100, false, "en"},
            {"Full-Stack JavaScript", "web-development", "MERN Stack Development", 
             "Build full-stack applications with MongoDB, Express, React, and Node.js", 
             CourseLevel.ADVANCED, 89.99, 69.99, 4200, true, "en"},
            
            // Mobile Development
            {"iOS Development with Swift", "mobile-development", "Create beautiful iOS apps", 
             "Learn iOS development with Swift and SwiftUI from scratch", 
             CourseLevel.BEGINNER, 69.99, 49.99, 3000, true, "en"},
            {"React Native Complete Guide", "mobile-development", "Build cross-platform mobile apps", 
             "Master React Native for iOS and Android development", 
             CourseLevel.INTERMEDIATE, 64.99, 44.99, 2700, false, "en"},
            {"Android Development with Kotlin", "mobile-development", "Modern Android development", 
             "Build native Android apps with Kotlin and Jetpack Compose", 
             CourseLevel.BEGINNER, 59.99, 39.99, 2800, true, "en"},
            {"Flutter & Dart Complete Course", "mobile-development", "Cross-platform mobile development", 
             "Create beautiful apps for iOS and Android with Flutter", 
             CourseLevel.INTERMEDIATE, 74.99, 54.99, 3200, false, "en"},
            
            // Data Science
            {"Python for Data Science", "data-science", "Data analysis with Python", 
             "Master Python, Pandas, NumPy, and data visualization", 
             CourseLevel.BEGINNER, 54.99, 34.99, 2500, true, "en"},
            {"Machine Learning A-Z", "data-science", "Hands-on machine learning", 
             "Learn ML algorithms, deep learning, and neural networks", 
             CourseLevel.ADVANCED, 94.99, 74.99, 4500, true, "en"},
            {"Deep Learning with TensorFlow", "data-science", "Neural networks and AI", 
             "Build and train neural networks with TensorFlow and Keras", 
             CourseLevel.ADVANCED, 89.99, 69.99, 3800, false, "en"},
            {"Data Visualization Masterclass", "data-science", "Create stunning visualizations", 
             "Master Tableau, Power BI, and D3.js for data visualization", 
             CourseLevel.INTERMEDIATE, 49.99, 29.99, 1800, false, "en"},
            
            // Business
            {"Digital Marketing Masterclass", "marketing", "Complete digital marketing course", 
             "Master SEO, social media, email marketing, and analytics", 
             CourseLevel.BEGINNER, 44.99, 24.99, 2200, false, "en"},
            {"Business Strategy Fundamentals", "business", "Strategic thinking for business", 
             "Learn business strategy, competitive analysis, and growth planning", 
             CourseLevel.INTERMEDIATE, 59.99, 39.99, 2000, false, "en"},
            {"Entrepreneurship Bootcamp", "business", "Start and grow your business", 
             "From idea to launch: complete guide to entrepreneurship", 
             CourseLevel.BEGINNER, 69.99, 49.99, 2800, true, "en"},
            {"Financial Analysis & Modeling", "business", "Master financial modeling", 
             "Learn financial analysis, valuation, and Excel modeling", 
             CourseLevel.ADVANCED, 79.99, 59.99, 2400, false, "en"},
            
            // Design
            {"UI/UX Design Masterclass", "design", "User experience and interface design", 
             "Master Figma, user research, and design thinking", 
             CourseLevel.BEGINNER, 54.99, 34.99, 2600, true, "en"},
            {"Graphic Design Complete Course", "design", "Adobe Creative Suite mastery", 
             "Learn Photoshop, Illustrator, and InDesign", 
             CourseLevel.BEGINNER, 49.99, 29.99, 2400, false, "en"},
            {"Motion Graphics with After Effects", "design", "Create stunning animations", 
             "Master After Effects for motion graphics and animation", 
             CourseLevel.INTERMEDIATE, 64.99, 44.99, 2200, false, "en"},
            
            // Cloud Computing
            {"AWS Certified Solutions Architect", "cloud-computing", "Master AWS cloud services", 
             "Prepare for AWS certification and learn cloud architecture", 
             CourseLevel.INTERMEDIATE, 84.99, 64.99, 3500, true, "en"},
            {"Azure Cloud Fundamentals", "cloud-computing", "Microsoft Azure complete guide", 
             "Learn Azure services, deployment, and management", 
             CourseLevel.BEGINNER, 69.99, 49.99, 2800, false, "en"},
            {"Google Cloud Platform Essentials", "cloud-computing", "GCP for developers", 
             "Master Google Cloud services and infrastructure", 
             CourseLevel.INTERMEDIATE, 74.99, 54.99, 2600, false, "en"},
            
            // DevOps
            {"Docker & Kubernetes Complete Guide", "devops", "Container orchestration mastery", 
             "Learn Docker, Kubernetes, and microservices deployment", 
             CourseLevel.ADVANCED, 79.99, 59.99, 3200, true, "en"},
            {"CI/CD Pipeline Masterclass", "devops", "Automate your deployments", 
             "Master Jenkins, GitLab CI, and GitHub Actions", 
             CourseLevel.INTERMEDIATE, 64.99, 44.99, 2400, false, "en"},
            {"Infrastructure as Code", "devops", "Terraform and Ansible", 
             "Automate infrastructure with Terraform, Ansible, and CloudFormation", 
             CourseLevel.ADVANCED, 74.99, 54.99, 2800, false, "en"},
            
            // Cybersecurity
            {"Ethical Hacking Complete Course", "cybersecurity", "Learn penetration testing", 
             "Master ethical hacking, penetration testing, and security auditing", 
             CourseLevel.ADVANCED, 89.99, 69.99, 3600, true, "en"},
            {"Cybersecurity Fundamentals", "cybersecurity", "Security basics for everyone", 
             "Learn network security, cryptography, and best practices", 
             CourseLevel.BEGINNER, 54.99, 34.99, 2200, false, "en"},
            {"Web Application Security", "cybersecurity", "Secure your web apps", 
             "Learn OWASP Top 10, secure coding, and vulnerability assessment", 
             CourseLevel.INTERMEDIATE, 69.99, 49.99, 2600, false, "en"},
            
            // Game Development
            {"Unity Game Development", "game-development", "Create games with Unity", 
             "Learn Unity, C#, and game design principles", 
             CourseLevel.BEGINNER, 64.99, 44.99, 3200, true, "en"},
            {"Unreal Engine 5 Complete Course", "game-development", "AAA game development", 
             "Master Unreal Engine 5, Blueprints, and C++", 
             CourseLevel.ADVANCED, 94.99, 74.99, 4000, true, "en"},
            {"2D Game Development", "game-development", "Create 2D games from scratch", 
             "Learn 2D game development with Unity and pixel art", 
             CourseLevel.BEGINNER, 49.99, 29.99, 2400, false, "en"},
            
            // Blockchain
            {"Blockchain Development", "blockchain", "Build decentralized applications", 
             "Learn Solidity, smart contracts, and Web3 development", 
             CourseLevel.ADVANCED, 89.99, 69.99, 3400, true, "en"},
            {"Cryptocurrency Trading", "blockchain", "Master crypto trading", 
             "Learn technical analysis, trading strategies, and risk management", 
             CourseLevel.INTERMEDIATE, 59.99, 39.99, 2000, false, "en"},
            {"NFT Development Complete Guide", "blockchain", "Create and sell NFTs", 
             "Learn NFT development, minting, and marketplace integration", 
             CourseLevel.INTERMEDIATE, 69.99, 49.99, 2200, false, "en"},
            
            // Photography
            {"Photography Masterclass", "photography", "Professional photography", 
             "Master camera settings, composition, and lighting", 
             CourseLevel.BEGINNER, 54.99, 34.99, 2600, false, "en"},
            {"Video Production Complete Course", "photography", "Create professional videos", 
             "Learn video shooting, editing, and post-production", 
             CourseLevel.INTERMEDIATE, 64.99, 44.99, 2800, false, "en"},
            {"Drone Photography & Videography", "photography", "Aerial photography mastery", 
             "Learn drone operation, aerial photography, and video editing", 
             CourseLevel.INTERMEDIATE, 74.99, 54.99, 2400, false, "en"}
        };

        for (int i = 0; i < courseData.length; i++) {
            Object[] data = courseData[i];
            String title = (String) data[0];
            String categorySlug = (String) data[1];
            String shortDesc = (String) data[2];
            String description = (String) data[3];
            CourseLevel level = (CourseLevel) data[4];
            double price = (double) data[5];
            double discountPrice = (double) data[6];
            int duration = (int) data[7];
            boolean featured = (boolean) data[8];
            String language = (String) data[9];

            String slug = title.toLowerCase()
                    .replaceAll("[^a-z0-9\\s-]", "")
                    .replaceAll("\\s+", "-")
                    .replaceAll("-+", "-");

            if (courseRepository.findBySlug(slug).isEmpty()) {
                User instructor = instructors.get(i % instructors.size());
                Category category = categories.get(categorySlug);

                Course course = Course.builder()
                        .title(title)
                        .slug(slug)
                        .shortDescription(shortDesc)
                        .description(description)
                        .level(level)
                        .status(CourseStatus.PUBLISHED)
                        .pricingType(PricingType.ONE_TIME)
                        .price(new BigDecimal(price))
                        .discountPrice(new BigDecimal(discountPrice))
                        .language(language)
                        .durationMinutes(duration)
                        .featured(featured)
                        .averageRating(4.0 + random.nextDouble() * 1.0) // 4.0 to 5.0
                        .totalRatings(50 + random.nextInt(200)) // 50 to 250
                        .totalEnrollments(100 + random.nextInt(900)) // 100 to 1000
                        .instructor(instructor)
                        .category(category)
                        .tags(new HashSet<>(Arrays.asList(
                                categorySlug.replace("-", " "),
                                level.name().toLowerCase(),
                                "online course"
                        )))
                        .requirements(Arrays.asList(
                                "Basic computer skills",
                                "Internet connection",
                                "Willingness to learn"
                        ))
                        .objectives(Arrays.asList(
                                "Master the fundamentals",
                                "Build real-world projects",
                                "Gain practical experience",
                                "Prepare for career advancement"
                        ))
                        .build();

                courseRepository.save(course);
                log.info("Created course: {}", title);
            }
        }
    }
}
