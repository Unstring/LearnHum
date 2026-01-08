package com.example.config;

import com.example.entity.ForumCategory;
import com.example.entity.ForumTopic;
import com.example.entity.User;
import com.example.repository.ForumCategoryRepository;
import com.example.repository.ForumTopicRepository;
import com.example.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
@Order(5)
@RequiredArgsConstructor
@Slf4j
public class ForumDataSeeder implements CommandLineRunner {
    
    private final ForumCategoryRepository categoryRepository;
    private final ForumTopicRepository topicRepository;
    private final UserRepository userRepository;
    
    @Override
    public void run(String... args) {
        if (categoryRepository.count() == 0) {
            log.info("Seeding forum data...");
            seedForum();
            log.info("Forum data seeded successfully");
        }
    }
    
    private void seedForum() {
        // Get first user as author (or create a system user)
        List<User> users = userRepository.findAll();
        if (users.isEmpty()) {
            log.warn("No users found for forum seeding. Skipping forum data seed.");
            return;
        }
        User author = users.get(0);
        
        // Create categories
        ForumCategory general = createCategory(
                "General Discussion",
                "general-discussion",
                "General topics and discussions about the platform",
                "MessageOutlined",
                "#1890ff",
                1
        );
        
        ForumCategory courseHelp = createCategory(
                "Course Help",
                "course-help",
                "Get help with courses and learning materials",
                "BookOutlined",
                "#52c41a",
                2
        );
        
        ForumCategory technical = createCategory(
                "Technical Support",
                "technical-support",
                "Technical issues and troubleshooting",
                "ToolOutlined",
                "#ff4d4f",
                3
        );
        
        ForumCategory announcements = createCategory(
                "Announcements",
                "announcements",
                "Official announcements and updates",
                "SoundOutlined",
                "#722ed1",
                4
        );
        
        ForumCategory feedback = createCategory(
                "Feedback & Suggestions",
                "feedback-suggestions",
                "Share your feedback and feature requests",
                "BulbOutlined",
                "#faad14",
                5
        );
        
        // Create topics for General Discussion
        createTopic(
                "Welcome to the Community Forum!",
                "welcome-to-community-forum",
                "Welcome everyone! This is a place to connect with other learners, ask questions, share knowledge, and discuss anything related to our platform.\n\nFeel free to introduce yourself and let us know what courses you're interested in!",
                general,
                author,
                true,
                false,
                false
        );
        
        createTopic(
                "How to Get the Most Out of This Platform",
                "how-to-get-most-out-platform",
                "Here are some tips to maximize your learning experience:\n\n1. Set clear learning goals\n2. Create a study schedule\n3. Engage with the community\n4. Take notes while learning\n5. Practice what you learn\n6. Don't hesitate to ask questions\n\nWhat strategies work best for you?",
                general,
                author,
                false,
                false,
                false
        );
        
        createTopic(
                "Share Your Learning Journey",
                "share-your-learning-journey",
                "We'd love to hear about your learning journey! What courses are you taking? What have you learned so far? What are your goals?\n\nSharing your progress can inspire others and help you stay motivated!",
                general,
                author,
                false,
                false,
                false
        );
        
        // Create topics for Course Help
        createTopic(
                "Best Practices for Online Learning",
                "best-practices-online-learning",
                "Online learning requires discipline and good habits. Here are some best practices:\n\n- Find a quiet study space\n- Minimize distractions\n- Take regular breaks\n- Review material regularly\n- Join study groups\n- Ask questions when stuck\n\nWhat works for you?",
                courseHelp,
                author,
                false,
                false,
                true
        );
        
        createTopic(
                "How to Track Your Progress Effectively",
                "track-progress-effectively",
                "Tracking your progress is crucial for staying motivated. Here's how:\n\n1. Use the built-in progress tracker\n2. Set weekly goals\n3. Keep a learning journal\n4. Celebrate small wins\n5. Review completed lessons\n\nHow do you track your learning progress?",
                courseHelp,
                author,
                false,
                false,
                false
        );
        
        createTopic(
                "Tips for Completing Courses Faster",
                "tips-completing-courses-faster",
                "Want to complete courses more efficiently? Try these tips:\n\n- Watch videos at 1.5x speed\n- Skip what you already know\n- Focus on practical exercises\n- Study during your peak hours\n- Use keyboard shortcuts\n- Take concise notes\n\nShare your productivity tips!",
                courseHelp,
                author,
                false,
                false,
                false
        );
        
        // Create topics for Technical Support
        createTopic(
                "Common Technical Issues and Solutions",
                "common-technical-issues-solutions",
                "Here are solutions to common technical problems:\n\n**Video won't play:**\n- Clear browser cache\n- Try a different browser\n- Check internet connection\n- Disable browser extensions\n\n**Can't log in:**\n- Reset your password\n- Clear cookies\n- Check email verification\n\n**Course not loading:**\n- Refresh the page\n- Check enrollment status\n- Contact support\n\nPost your issues below!",
                technical,
                author,
                true,
                false,
                false
        );
        
        createTopic(
                "Browser Compatibility Guide",
                "browser-compatibility-guide",
                "For the best experience, we recommend:\n\n✅ Chrome (latest version)\n✅ Firefox (latest version)\n✅ Safari (latest version)\n✅ Edge (latest version)\n\nMake sure JavaScript is enabled and cookies are allowed. If you're experiencing issues, try updating your browser or switching to a different one.",
                technical,
                author,
                false,
                false,
                true
        );
        
        // Create topics for Announcements
        createTopic(
                "Platform Updates - January 2026",
                "platform-updates-january-2026",
                "We're excited to announce several new features:\n\n🎉 New community forum\n📚 Enhanced help center\n📊 System status page\n📝 Comprehensive documentation\n🌙 Improved dark mode\n⚡ Performance optimizations\n\nStay tuned for more updates!",
                announcements,
                author,
                true,
                true,
                false
        );
        
        createTopic(
                "New Courses Coming Soon",
                "new-courses-coming-soon",
                "We're working on exciting new courses:\n\n- Advanced Web Development\n- Machine Learning Fundamentals\n- Cloud Architecture\n- Mobile App Development\n- Data Science with Python\n\nWhich topics interest you most? Let us know!",
                announcements,
                author,
                true,
                false,
                false
        );
        
        // Create topics for Feedback
        createTopic(
                "What Features Would You Like to See?",
                "what-features-would-you-like",
                "We're always looking to improve! What features would make your learning experience better?\n\nSome ideas we're considering:\n- Live coding sessions\n- Peer code reviews\n- Project showcases\n- Study groups\n- Mobile app\n\nShare your suggestions below!",
                feedback,
                author,
                false,
                false,
                false
        );
        
        createTopic(
                "How Can We Improve the Platform?",
                "how-can-we-improve-platform",
                "Your feedback matters! Tell us:\n\n- What do you love about the platform?\n- What could be better?\n- What frustrates you?\n- What's missing?\n\nWe read every comment and use your feedback to prioritize improvements.",
                feedback,
                author,
                false,
                false,
                false
        );
    }
    
    private ForumCategory createCategory(String name, String slug, String description,
                                        String icon, String color, int displayOrder) {
        ForumCategory category = new ForumCategory();
        category.setName(name);
        category.setSlug(slug);
        category.setDescription(description);
        category.setIcon(icon);
        category.setColor(color);
        category.setDisplayOrder(displayOrder);
        category.setIsActive(true);
        category.setTopicCount(0);
        category.setPostCount(0);
        return categoryRepository.save(category);
    }
    
    private void createTopic(String title, String slug, String content,
                            ForumCategory category, User author,
                            boolean isPinned, boolean isLocked, boolean isSolved) {
        ForumTopic topic = new ForumTopic();
        topic.setTitle(title);
        topic.setSlug(slug);
        topic.setContent(content);
        topic.setCategory(category);
        topic.setAuthor(author);
        topic.setIsPinned(isPinned);
        topic.setIsLocked(isLocked);
        topic.setIsSolved(isSolved);
        topic.setViewCount((int) (Math.random() * 500));
        topic.setReplyCount(0);
        topic.setLastReplyAt(LocalDateTime.now().minusDays((long) (Math.random() * 30)));
        topicRepository.save(topic);
        
        // Update category counts
        category.setTopicCount(category.getTopicCount() + 1);
        categoryRepository.save(category);
    }
}
