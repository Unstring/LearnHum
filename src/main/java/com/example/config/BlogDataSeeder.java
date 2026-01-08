package com.example.config;

import com.example.entity.BlogPost;
import com.example.entity.User;
import com.example.entity.enums.BlogStatus;
import com.example.repository.BlogPostRepository;
import com.example.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Component
@Order(6)
@RequiredArgsConstructor
@Slf4j
public class BlogDataSeeder implements CommandLineRunner {
    
    private final BlogPostRepository blogPostRepository;
    private final UserRepository userRepository;
    
    @Override
    public void run(String... args) {
        if (blogPostRepository.count() == 0) {
            log.info("Seeding blog data...");
            seedBlog();
            log.info("Blog data seeded successfully");
        }
    }
    
    private void seedBlog() {
        // Get first user as author
        List<User> users = userRepository.findAll();
        if (users.isEmpty()) {
            log.warn("No users found for blog seeding. Skipping blog data seed.");
            return;
        }
        User author = users.get(0);
        
        // Create blog posts
        createBlogPost(
                "Welcome to Our Learning Platform",
                "welcome-to-learning-platform",
                "We're excited to launch our new learning platform designed to help you master new skills and advance your career.",
                "Welcome to our brand new learning platform! We've built this with one goal in mind: to make learning accessible, engaging, and effective for everyone.\n\n## What Makes Us Different\n\nOur platform combines cutting-edge technology with proven teaching methods to deliver an exceptional learning experience. Whether you're a beginner or an advanced learner, we have something for you.\n\n## Features You'll Love\n\n- **Interactive Courses**: Learn by doing with hands-on projects and exercises\n- **Expert Instructors**: Learn from industry professionals with real-world experience\n- **Flexible Learning**: Study at your own pace, on your own schedule\n- **Community Support**: Connect with fellow learners and get help when you need it\n- **Certificates**: Earn recognized certificates to showcase your achievements\n\n## Getting Started\n\nGetting started is easy! Browse our course catalog, enroll in courses that interest you, and start learning today. Our intuitive interface makes it simple to track your progress and stay motivated.\n\n## Join Our Community\n\nLearning is better together. Join our community forum to connect with other learners, ask questions, and share your knowledge. We're building a supportive environment where everyone can thrive.\n\nWelcome aboard, and happy learning!",
                author,
                Set.of("announcement", "platform", "welcome"),
                true,
                8,
                "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
        );
        
        createBlogPost(
                "10 Tips for Effective Online Learning",
                "10-tips-effective-online-learning",
                "Master the art of online learning with these proven strategies that will help you stay focused and achieve your goals.",
                "Online learning offers incredible flexibility, but it also requires discipline and good habits. Here are 10 tips to help you succeed:\n\n## 1. Create a Dedicated Study Space\n\nSet up a quiet, comfortable area specifically for learning. This helps your brain associate that space with focus and productivity.\n\n## 2. Set Clear Goals\n\nDefine what you want to achieve. Break large goals into smaller, manageable milestones to stay motivated.\n\n## 3. Establish a Routine\n\nConsistency is key. Set regular study times and stick to them. Your brain will adapt and be ready to learn during these periods.\n\n## 4. Minimize Distractions\n\nTurn off notifications, close unnecessary tabs, and let others know when you're studying. Use website blockers if needed.\n\n## 5. Take Regular Breaks\n\nUse the Pomodoro Technique: study for 25 minutes, then take a 5-minute break. This prevents burnout and improves retention.\n\n## 6. Engage Actively\n\nDon't just watch videos passively. Take notes, ask questions, and complete exercises. Active learning leads to better understanding.\n\n## 7. Join Study Groups\n\nConnect with other learners. Discussing concepts with peers reinforces your understanding and provides different perspectives.\n\n## 8. Practice Regularly\n\nApply what you learn immediately. Build projects, solve problems, and experiment. Practice makes perfect.\n\n## 9. Track Your Progress\n\nMonitor your advancement through courses. Celebrate small wins to stay motivated and identify areas needing more attention.\n\n## 10. Don't Be Afraid to Ask for Help\n\nIf you're stuck, reach out! Use forums, contact instructors, or join community discussions. Everyone needs help sometimes.\n\n## Conclusion\n\nOnline learning is a powerful tool for personal and professional growth. With these strategies, you'll be well-equipped to make the most of your learning journey. Remember, consistency beats intensity every time!",
                author,
                Set.of("learning", "tips", "productivity", "education"),
                true,
                12,
                "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800"
        );
        
        createBlogPost(
                "The Future of Education: Trends to Watch in 2026",
                "future-of-education-2026",
                "Explore the emerging trends shaping the future of education and how they'll impact learners and educators alike.",
                "Education is evolving rapidly, driven by technology and changing learner needs. Here are the key trends shaping education in 2026:\n\n## AI-Powered Personalization\n\nArtificial intelligence is revolutionizing how we learn. AI tutors provide personalized feedback, adapt content to individual learning styles, and identify knowledge gaps in real-time.\n\n## Microlearning\n\nBite-sized lessons are becoming the norm. Short, focused content fits busy schedules and improves retention. Learners can master concepts in 5-10 minute sessions.\n\n## Immersive Technologies\n\nVirtual and augmented reality are creating immersive learning experiences. From virtual labs to historical recreations, these technologies make learning more engaging and memorable.\n\n## Skills-Based Learning\n\nThe focus is shifting from degrees to skills. Employers value practical abilities over credentials. Platforms are offering skill-based certifications that directly translate to job requirements.\n\n## Collaborative Learning\n\nSocial learning is on the rise. Peer-to-peer learning, group projects, and community-driven education foster collaboration and real-world problem-solving skills.\n\n## Lifelong Learning\n\nContinuous education is no longer optional. Professionals are constantly upskilling to stay relevant. Platforms are adapting to support career-long learning journeys.\n\n## Gamification\n\nGame elements make learning fun and engaging. Points, badges, leaderboards, and challenges motivate learners and increase completion rates.\n\n## Mobile-First Learning\n\nLearning is happening on smartphones. Mobile-optimized content allows learning anywhere, anytime. Apps are becoming the primary learning interface.\n\n## Data-Driven Insights\n\nAnalytics help learners understand their progress and optimize their study strategies. Educators use data to improve course effectiveness.\n\n## Conclusion\n\nThe future of education is exciting and full of possibilities. These trends are making learning more accessible, effective, and engaging than ever before. Embrace these changes and stay ahead of the curve!",
                author,
                Set.of("education", "trends", "future", "technology"),
                true,
                10,
                "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
        );
        
        createBlogPost(
                "How to Choose the Right Course for Your Career Goals",
                "choose-right-course-career-goals",
                "A comprehensive guide to selecting courses that align with your career aspirations and maximize your learning investment.",
                "Choosing the right course can be overwhelming with so many options available. Here's how to make the best decision:\n\n## Assess Your Current Skills\n\nStart by honestly evaluating your current skill level. This helps you choose courses that are challenging but not overwhelming.\n\n## Define Your Career Goals\n\nWhat do you want to achieve? A promotion? A career change? A new skill? Clear goals help you select relevant courses.\n\n## Research Industry Demands\n\nLook at job postings in your target field. What skills are employers seeking? Focus on courses that teach in-demand skills.\n\n## Check Course Content\n\nReview the syllabus carefully. Does it cover what you need to learn? Are the topics current and relevant?\n\n## Evaluate Instructor Credentials\n\nLook for instructors with real-world experience. Industry professionals bring practical insights that academic-only instructors might miss.\n\n## Read Reviews\n\nStudent reviews provide valuable insights. Look for comments about course quality, instructor responsiveness, and practical value.\n\n## Consider Time Commitment\n\nBe realistic about your available time. Choose courses that fit your schedule. It's better to complete one course well than to start many and finish none.\n\n## Look for Hands-On Projects\n\nTheory is important, but practice is essential. Courses with projects help you build a portfolio and apply what you learn.\n\n## Check for Certificates\n\nIf credentials matter for your goals, ensure the course offers recognized certificates that employers value.\n\n## Start with Fundamentals\n\nDon't skip basics. A strong foundation makes advanced topics easier to understand and apply.\n\n## Conclusion\n\nThe right course can accelerate your career and open new opportunities. Take time to choose wisely, and your investment will pay off!",
                author,
                Set.of("career", "courses", "guide", "professional-development"),
                false,
                9,
                "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
        );
        
        createBlogPost(
                "Building a Portfolio: Showcase Your Skills Effectively",
                "building-portfolio-showcase-skills",
                "Learn how to create a compelling portfolio that demonstrates your abilities and attracts potential employers.",
                "A strong portfolio is your ticket to career opportunities. Here's how to build one that stands out:\n\n## Why Portfolios Matter\n\nPortfolios provide tangible proof of your skills. They show what you can do, not just what you know. Employers love seeing real work.\n\n## Choose Quality Over Quantity\n\nInclude 5-10 of your best projects. Each should demonstrate different skills and showcase your range. Quality always beats quantity.\n\n## Tell the Story\n\nFor each project, explain:\n- The problem you solved\n- Your approach and process\n- Technologies and tools used\n- Challenges faced and overcome\n- Results and impact\n\n## Show Your Process\n\nInclude sketches, wireframes, or early versions. This demonstrates your thinking and problem-solving abilities.\n\n## Make It Accessible\n\nUse a clean, professional design. Ensure your portfolio loads quickly and works on all devices. Include clear navigation.\n\n## Include Live Demos\n\nWhenever possible, provide working demos. Let visitors interact with your projects. This is more impressive than screenshots.\n\n## Keep It Updated\n\nRegularly add new projects and remove outdated ones. Your portfolio should reflect your current skill level.\n\n## Add Testimonials\n\nInclude feedback from clients, instructors, or colleagues. Social proof builds credibility.\n\n## Optimize for SEO\n\nUse relevant keywords so employers can find you. Include descriptions and alt text for images.\n\n## Make Contact Easy\n\nInclude multiple ways to reach you. Add links to your LinkedIn, GitHub, and other professional profiles.\n\n## Conclusion\n\nYour portfolio is your professional showcase. Invest time in making it excellent, and it will open doors throughout your career!",
                author,
                Set.of("portfolio", "career", "skills", "professional-development"),
                false,
                11,
                "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
        );
        
        createBlogPost(
                "The Power of Community in Online Learning",
                "power-of-community-online-learning",
                "Discover how connecting with fellow learners can enhance your educational experience and accelerate your progress.",
                "Learning doesn't have to be a solitary journey. Here's why community matters:\n\n## Learning Together\n\nWhen you learn with others, you gain different perspectives, share resources, and stay motivated. Community transforms education from a solo activity into a collaborative adventure.\n\n## Benefits of Learning Communities\n\n### Motivation and Accountability\nSeeing others progress motivates you to keep going. Study groups create accountability that helps you stay on track.\n\n### Diverse Perspectives\nEveryone brings unique experiences and insights. Discussions deepen understanding and reveal new ways of thinking.\n\n### Networking Opportunities\nYour fellow learners are future colleagues, collaborators, and friends. These connections can lead to job opportunities and partnerships.\n\n### Faster Problem Solving\nStuck on a problem? Someone in the community has likely faced it before. Get help quickly and help others in return.\n\n### Emotional Support\nLearning can be challenging. A supportive community provides encouragement during difficult times and celebrates your successes.\n\n## How to Engage\n\n### Join Forums\nParticipate in course forums and community discussions. Ask questions, share insights, and help others.\n\n### Form Study Groups\nConnect with learners at similar levels. Meet regularly to discuss concepts and work through challenges together.\n\n### Attend Virtual Events\nJoin webinars, workshops, and live sessions. These events provide opportunities to interact with instructors and peers.\n\n### Share Your Work\nPost your projects and get feedback. Constructive criticism helps you improve and inspires others.\n\n### Be Active\nRegular participation builds relationships. Comment on posts, answer questions, and contribute to discussions.\n\n## Building Connections\n\nDon't be shy! Introduce yourself, share your goals, and be genuine. Most people are friendly and eager to connect.\n\n## Conclusion\n\nCommunity is the secret ingredient that makes online learning truly effective. Engage, contribute, and watch your learning experience transform!",
                author,
                Set.of("community", "learning", "collaboration", "networking"),
                true,
                7,
                "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
        );
    }
    
    private void createBlogPost(String title, String slug, String excerpt, String content,
                               User author, Set<String> tags, boolean isFeatured,
                               int readingTime, String imageUrl) {
        BlogPost post = new BlogPost();
        post.setTitle(title);
        post.setSlug(slug);
        post.setExcerpt(excerpt);
        post.setContent(content);
        post.setAuthor(author);
        post.setStatus(BlogStatus.PUBLISHED);
        post.setPublishedAt(LocalDateTime.now().minusDays((long) (Math.random() * 30)));
        post.setTags(new HashSet<>(tags));
        post.setIsFeatured(isFeatured);
        post.setReadingTimeMinutes(readingTime);
        post.setFeaturedImageUrl(imageUrl);
        post.setViewCount((int) (Math.random() * 1000));
        post.setMetaTitle(title);
        post.setMetaDescription(excerpt);
        blogPostRepository.save(post);
    }
}
