package com.example.config;

import com.example.entity.HelpArticle;
import com.example.entity.HelpCategory;
import com.example.repository.HelpArticleRepository;
import com.example.repository.HelpCategoryRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@Order(4)
@RequiredArgsConstructor
@Slf4j
public class HelpCenterDataSeeder implements CommandLineRunner {
    
    private final HelpCategoryRepository categoryRepository;
    private final HelpArticleRepository articleRepository;
    
    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            log.info("Seeding help center data...");
            seedHelpCenter();
            log.info("Help center data seeded successfully");
        }
    }
    
    private void seedHelpCenter() {
        // Create categories
        HelpCategory gettingStarted = createCategory(
                "Getting Started",
                "getting-started",
                "Learn the basics and get up and running quickly",
                "RocketOutlined",
                "#1890ff",
                1
        );
        
        HelpCategory accountManagement = createCategory(
                "Account Management",
                "account-management",
                "Manage your account settings and preferences",
                "UserOutlined",
                "#52c41a",
                2
        );
        
        HelpCategory coursesLearning = createCategory(
                "Courses & Learning",
                "courses-learning",
                "Everything about courses, enrollments, and learning",
                "BookOutlined",
                "#722ed1",
                3
        );
        
        HelpCategory billing = createCategory(
                "Billing & Subscriptions",
                "billing-subscriptions",
                "Payment, subscriptions, and billing information",
                "CreditCardOutlined",
                "#faad14",
                4
        );
        
        HelpCategory troubleshooting = createCategory(
                "Troubleshooting",
                "troubleshooting",
                "Common issues and how to resolve them",
                "ToolOutlined",
                "#ff4d4f",
                5
        );
        
        HelpCategory security = createCategory(
                "Security & Privacy",
                "security-privacy",
                "Keep your account secure and protect your privacy",
                "LockOutlined",
                "#13c2c2",
                6
        );
        
        // Create articles for Getting Started
        createArticle(
                "How to Create an Account",
                "how-to-create-an-account",
                "Creating an account is quick and easy. Click the 'Sign Up' button in the top right corner, fill in your details including email, password, and name. Verify your email address by clicking the link sent to your inbox. Once verified, you can start exploring courses and content immediately.",
                "Learn how to create your account and get started",
                gettingStarted,
                "EditOutlined",
                1,
                true,
                true
        );
        
        createArticle(
                "Navigating the Dashboard",
                "navigating-the-dashboard",
                "Your dashboard is your central hub for all activities. From here, you can access your enrolled courses, track your progress, view notifications, and manage your profile. The sidebar menu provides quick access to all major sections including My Enrollments, Organizations, and Profile Settings. Use the search bar to quickly find courses or content.",
                "A complete guide to using your dashboard effectively",
                gettingStarted,
                "CompassOutlined",
                2,
                true,
                true
        );
        
        createArticle(
                "Finding and Enrolling in Courses",
                "finding-enrolling-courses",
                "Browse our course catalog by clicking 'Courses' in the main menu. Use filters to narrow down by category, level, or price. Click on any course to view detailed information including syllabus, instructor details, and student reviews. Click 'Enroll Now' to start learning. Free courses are instantly accessible, while paid courses require payment completion.",
                "Discover how to find and enroll in courses",
                gettingStarted,
                "ReadOutlined",
                3,
                true,
                true
        );
        
        // Create articles for Account Management
        createArticle(
                "Updating Your Profile",
                "updating-your-profile",
                "Keep your profile up to date by navigating to Profile Settings from your dashboard. You can update your name, email, profile picture, bio, phone number, and timezone. Changes are saved automatically. A complete profile helps instructors and peers connect with you better.",
                "Learn how to update your profile information",
                accountManagement,
                "FormOutlined",
                1,
                true,
                false
        );
        
        createArticle(
                "Changing Your Password",
                "changing-your-password",
                "To change your password, go to Profile Settings and click on 'Security'. Enter your current password, then your new password twice to confirm. We recommend using a strong password with at least 8 characters, including uppercase, lowercase, numbers, and special characters. You'll be logged out of all devices after changing your password.",
                "Step-by-step guide to changing your password",
                accountManagement,
                "KeyOutlined",
                2,
                true,
                false
        );
        
        createArticle(
                "Managing Email Notifications",
                "managing-email-notifications",
                "Control what emails you receive by visiting Notification Settings. You can customize notifications for course updates, new content, announcements, marketing emails, and more. Toggle each category on or off based on your preferences. Changes take effect immediately.",
                "Customize your email notification preferences",
                accountManagement,
                "MailOutlined",
                3,
                true,
                false
        );
        
        // Create articles for Courses & Learning
        createArticle(
                "How to Track Your Progress",
                "track-your-progress",
                "Your learning progress is automatically tracked as you complete lessons. View your overall progress on the course page or in your dashboard. Each lesson is marked as complete when you finish watching the video or reading the content. You can also manually mark lessons as complete. Progress bars show your completion percentage for each course.",
                "Monitor your learning journey and track completion",
                coursesLearning,
                "BarChartOutlined",
                1,
                true,
                true
        );
        
        createArticle(
                "Accessing Course Materials",
                "accessing-course-materials",
                "All course materials are available in the course player. This includes video lessons, downloadable resources, quizzes, and assignments. Click on any lesson to start learning. Use the sidebar to navigate between lessons. Downloaded materials can be found in the Resources tab. Some materials may only be available to enrolled students.",
                "Learn how to access and download course materials",
                coursesLearning,
                "FolderOutlined",
                2,
                true,
                false
        );
        
        createArticle(
                "Completing Quizzes and Assignments",
                "completing-quizzes-assignments",
                "Quizzes and assignments help reinforce your learning. Access them from the course curriculum. Read instructions carefully before starting. Most quizzes have time limits and limited attempts. Submit your answers before the deadline. You'll receive instant feedback for multiple-choice questions. Assignments may require instructor review.",
                "Guidelines for completing course assessments",
                coursesLearning,
                "CheckCircleOutlined",
                3,
                true,
                false
        );
        
        createArticle(
                "Earning Certificates",
                "earning-certificates",
                "Complete all course requirements to earn your certificate. This typically includes finishing all lessons, passing quizzes, and submitting assignments. Once you meet all requirements, your certificate will be automatically generated. Download it from your dashboard or course page. Certificates include your name, course title, completion date, and a unique verification code.",
                "How to earn and download course certificates",
                coursesLearning,
                "TrophyOutlined",
                4,
                true,
                true
        );
        
        // Create articles for Billing
        createArticle(
                "Understanding Subscription Plans",
                "understanding-subscription-plans",
                "We offer multiple subscription tiers to fit your needs. Free plan includes limited course access. Pro plan provides unlimited access to all courses, downloadable resources, and certificates. Enterprise plan adds team management, custom branding, and priority support. Compare plans on our Pricing page. You can upgrade or downgrade anytime.",
                "Learn about our subscription plans and pricing",
                billing,
                "DollarOutlined",
                1,
                true,
                false
        );
        
        createArticle(
                "Payment Methods",
                "payment-methods",
                "We accept all major credit cards (Visa, Mastercard, American Express), debit cards, and PayPal. Payment information is securely processed and encrypted. We don't store your full card details. You can save payment methods for faster checkout. Update or remove payment methods in Billing Settings.",
                "Accepted payment methods and how to manage them",
                billing,
                "CreditCardOutlined",
                2,
                true,
                false
        );
        
        createArticle(
                "Canceling Your Subscription",
                "canceling-subscription",
                "You can cancel your subscription anytime from Billing Settings. Click 'Cancel Subscription' and confirm. You'll retain access until the end of your current billing period. No refunds for partial months. Your data and progress are saved if you decide to resubscribe later. You can also pause your subscription for up to 3 months.",
                "How to cancel or pause your subscription",
                billing,
                "CloseCircleOutlined",
                3,
                true,
                false
        );
        
        createArticle(
                "Refund Policy",
                "refund-policy",
                "We offer a 30-day money-back guarantee for all paid courses and subscriptions. If you're not satisfied, request a refund within 30 days of purchase. Contact support with your order number. Refunds are processed within 5-7 business days. Note that refunds are not available for courses where you've completed more than 50% of the content.",
                "Our refund policy and how to request refunds",
                billing,
                "MoneyCollectOutlined",
                4,
                true,
                false
        );
        
        // Create articles for Troubleshooting
        createArticle(
                "Video Playback Issues",
                "video-playback-issues",
                "If videos won't play, first check your internet connection. Try refreshing the page or clearing your browser cache. Ensure your browser is up to date. Disable browser extensions that might block videos. Try a different browser or device. If issues persist, check our Status page for any ongoing issues or contact support with details about your browser and device.",
                "Troubleshoot common video playback problems",
                troubleshooting,
                "PlayCircleOutlined",
                1,
                true,
                false
        );
        
        createArticle(
                "Login Problems",
                "login-problems",
                "Can't log in? First, verify you're using the correct email and password. Passwords are case-sensitive. Try resetting your password using the 'Forgot Password' link. Check if your account email is verified. Clear browser cookies and cache. Disable VPN if you're using one. If you're still locked out, contact support for assistance.",
                "Solutions for login and authentication issues",
                troubleshooting,
                "UnlockOutlined",
                2,
                true,
                false
        );
        
        createArticle(
                "Course Not Loading",
                "course-not-loading",
                "If a course page won't load, try these steps: Refresh the page, clear browser cache, check your internet connection, try a different browser, disable ad blockers, and ensure you're properly enrolled in the course. If the course was recently purchased, wait a few minutes for enrollment to process. Contact support if the issue continues.",
                "Fix issues with courses not loading properly",
                troubleshooting,
                "WarningOutlined",
                3,
                true,
                false
        );
        
        // Create articles for Security & Privacy
        createArticle(
                "Enabling Two-Factor Authentication",
                "enabling-two-factor-authentication",
                "Protect your account with two-factor authentication (2FA). Go to Security Settings and click 'Enable 2FA'. Scan the QR code with an authenticator app like Google Authenticator or Authy. Enter the 6-digit code to verify. Save your backup codes in a safe place. You'll need to enter a code from your authenticator app each time you log in.",
                "Add an extra layer of security to your account",
                security,
                "SafetyOutlined",
                1,
                true,
                true
        );
        
        createArticle(
                "Privacy Settings",
                "privacy-settings",
                "Control who can see your information in Privacy Settings. Choose whether your profile is public or private. Decide if other users can see your enrolled courses, progress, and achievements. Control whether you appear in search results. Manage data sharing preferences for analytics and marketing. Your learning data is always private and never sold to third parties.",
                "Manage your privacy and data sharing preferences",
                security,
                "SafetyCertificateOutlined",
                2,
                true,
                false
        );
        
        createArticle(
                "Data Protection and GDPR",
                "data-protection-gdpr",
                "We take data protection seriously and comply with GDPR regulations. Your personal data is encrypted and securely stored. You have the right to access, correct, or delete your data anytime. Export your data from Account Settings. Request account deletion from the same page. We retain minimal data for legal and operational purposes. Read our full Privacy Policy for details.",
                "How we protect your data and comply with GDPR",
                security,
                "FileTextOutlined",
                3,
                true,
                false
        );
    }
    
    private HelpCategory createCategory(String name, String slug, String description, 
                                       String icon, String color, int displayOrder) {
        HelpCategory category = new HelpCategory();
        category.setName(name);
        category.setSlug(slug);
        category.setDescription(description);
        category.setIcon(icon);
        category.setColor(color);
        category.setDisplayOrder(displayOrder);
        category.setIsActive(true);
        category.setArticleCount(0);
        return categoryRepository.save(category);
    }
    
    private void createArticle(String title, String slug, String content, String excerpt,
                              HelpCategory category, String icon, int displayOrder,
                              boolean isPublished, boolean isFeatured) {
        HelpArticle article = new HelpArticle();
        article.setTitle(title);
        article.setSlug(slug);
        article.setContent(content);
        article.setExcerpt(excerpt);
        article.setCategory(category);
        article.setIcon(icon);
        article.setDisplayOrder(displayOrder);
        article.setIsPublished(isPublished);
        article.setIsFeatured(isFeatured);
        article.setViewCount(0);
        article.setHelpfulCount(0);
        article.setNotHelpfulCount(0);
        articleRepository.save(article);
        
        // Update category count
        category.setArticleCount(category.getArticleCount() + 1);
        categoryRepository.save(category);
    }
}
