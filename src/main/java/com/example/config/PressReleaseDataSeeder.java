package com.example.config;

import com.example.entity.PressRelease;
import com.example.repository.PressReleaseRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@Order(8)
@RequiredArgsConstructor
@Slf4j
public class PressReleaseDataSeeder implements CommandLineRunner {
    
    private final PressReleaseRepository pressReleaseRepository;
    
    @Override
    public void run(String... args) {
        if (pressReleaseRepository.count() == 0) {
            log.info("Seeding press release data...");
            seedPressReleases();
            log.info("Press release data seeded successfully");
        }
    }
    
    private void seedPressReleases() {
        createPressRelease(
                "Platform Launches with 500+ Courses",
                "platform-launches-500-courses",
                "Our learning platform officially launches today with over 500 courses across 20+ categories, making quality education accessible to everyone.",
                "We are thrilled to announce the official launch of our comprehensive learning platform. After months of development and testing, we're ready to serve learners worldwide with over 500 carefully curated courses.\n\n## A New Era of Learning\n\nOur platform represents a significant milestone in online education. We've partnered with industry experts and educators to create content that's both engaging and practical.\n\n## What We Offer\n\n- 500+ courses across 20+ categories\n- Expert instructors with real-world experience\n- Interactive learning experiences\n- Flexible scheduling and self-paced learning\n- Industry-recognized certificates\n\n## Our Mission\n\nWe believe education should be accessible to everyone, regardless of location or background. Our platform breaks down barriers and opens doors to new opportunities.\n\n## Looking Forward\n\nThis is just the beginning. We're committed to continuously expanding our course library and improving the learning experience based on user feedback.\n\nJoin us on this exciting journey!",
                "PRODUCT_LAUNCH",
                "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800"
        );
        
        createPressRelease(
                "Partnership with Leading Tech Companies Announced",
                "partnership-tech-companies",
                "We've partnered with major technology companies to offer exclusive courses and certification programs that align with industry needs.",
                "Today we're excited to announce strategic partnerships with several leading technology companies. These collaborations will bring exclusive content and certification programs to our platform.\n\n## Partnership Highlights\n\nOur partners include companies at the forefront of technology innovation. Together, we're creating courses that reflect current industry practices and future trends.\n\n## Benefits for Learners\n\n- Access to exclusive course content\n- Industry-recognized certifications\n- Direct pathways to career opportunities\n- Insights from company experts\n- Real-world project experiences\n\n## Course Development\n\nOur partners are actively involved in course development, ensuring content remains relevant and practical. Learners will gain skills that employers actually need.\n\n## Career Opportunities\n\nThese partnerships also create direct pathways to employment. Top-performing students may receive interview opportunities with our partner companies.\n\n## Expanding Access\n\nWe're committed to making these premium courses accessible. Scholarship programs will ensure talented learners can participate regardless of financial circumstances.\n\nThis is a game-changer for online education!",
                "PARTNERSHIP",
                "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
        );
        
        createPressRelease(
                "1 Million Learners Milestone Reached",
                "one-million-learners-milestone",
                "We're proud to announce that our platform has reached 1 million registered learners, marking a significant achievement in our mission to democratize education.",
                "We're incredibly proud to share that our platform has reached 1 million registered learners! This milestone represents our community's trust and our commitment to quality education.\n\n## Growth Journey\n\nFrom our launch to this moment, we've focused on creating value for every learner. This achievement validates our approach and motivates us to do even better.\n\n## Community Impact\n\nOur learners come from over 150 countries, representing diverse backgrounds and goals. Together, they've completed millions of lessons and earned thousands of certificates.\n\n## Success Stories\n\nMany learners have transformed their careers through our platform. From career changes to promotions, the impact is real and measurable.\n\n## Platform Improvements\n\nReaching this milestone has taught us valuable lessons. We've used learner feedback to continuously improve the platform experience.\n\n## What's Next\n\nWe're not stopping here. Our roadmap includes:\n- More course categories\n- Enhanced learning features\n- Improved mobile experience\n- Expanded language support\n- Advanced analytics for learners\n\n## Thank You\n\nThis achievement belongs to our entire community - learners, instructors, and partners. Thank you for being part of this journey!\n\nHere's to the next million!",
                "MILESTONE",
                "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
        );
        
        createPressRelease(
                "New Mobile App Launches on iOS and Android",
                "mobile-app-launch",
                "Learn on the go with our new mobile apps, now available on iOS and Android with full feature parity to the web platform.",
                "We're excited to announce the launch of our mobile applications for iOS and Android. Now you can learn anywhere, anytime, with the full power of our platform in your pocket.\n\n## Mobile-First Learning\n\nOur mobile apps are built from the ground up for mobile learning. Every feature has been optimized for smaller screens and touch interactions.\n\n## Key Features\n\n- Full course access and playback\n- Offline download capability\n- Progress synchronization\n- Push notifications for updates\n- Mobile-optimized quizzes and exercises\n- Community forum access\n\n## Seamless Experience\n\nStart a lesson on your phone during your commute, continue on your tablet at lunch, and finish on your computer at home. Everything syncs automatically.\n\n## Performance Optimized\n\nWe've optimized video streaming for mobile networks, ensuring smooth playback even on slower connections. Offline mode lets you download content for learning without internet.\n\n## User Interface\n\nThe mobile interface is clean, intuitive, and designed for one-handed use. Navigation is simple, and all features are easily accessible.\n\n## Download Now\n\nBoth apps are available now:\n- iOS: App Store\n- Android: Google Play Store\n\nJoin millions of learners who are already learning on the go!",
                "PRODUCT_LAUNCH",
                "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800"
        );
        
        createPressRelease(
                "Series B Funding Round Completed",
                "series-b-funding-round",
                "We've successfully closed our Series B funding round, raising $50 million to accelerate platform development and global expansion.",
                "We're pleased to announce the successful completion of our Series B funding round, raising $50 million from leading venture capital firms and strategic investors.\n\n## Investment Details\n\nThis round was led by prominent education technology investors who share our vision of making quality education accessible globally.\n\n## Use of Funds\n\nThe investment will be used to:\n- Expand course library significantly\n- Enhance platform technology and features\n- Grow our team of engineers and educators\n- Enter new international markets\n- Develop advanced AI-powered learning tools\n\n## Market Validation\n\nThis funding validates our business model and growth trajectory. Investors recognize the massive opportunity in online education and our unique position in the market.\n\n## Technology Innovation\n\nA significant portion of funds will go toward developing cutting-edge learning technologies, including AI-powered personalization and adaptive learning systems.\n\n## Global Expansion\n\nWe'll be expanding into new markets, with localized content and language support. Our goal is to serve learners in every corner of the world.\n\n## Team Growth\n\nWe're hiring! This funding allows us to bring on top talent in engineering, content creation, and education. Join us in transforming education.\n\n## Commitment to Mission\n\nDespite this growth, our mission remains unchanged: democratize education and create opportunities for everyone. This funding accelerates that mission.\n\nThank you to our investors, team, and community for making this possible!",
                "FUNDING",
                "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800"
        );
        
        createPressRelease(
                "AI-Powered Learning Assistant Introduced",
                "ai-learning-assistant",
                "Meet your new study companion: an AI-powered learning assistant that provides personalized guidance and instant help.",
                "We're introducing an innovative AI-powered learning assistant that will revolutionize how students learn on our platform.\n\n## Intelligent Support\n\nOur AI assistant is available 24/7 to answer questions, explain concepts, and provide personalized learning recommendations. It's like having a tutor always by your side.\n\n## Key Capabilities\n\n- Answer questions about course content\n- Explain complex concepts in simple terms\n- Provide additional examples and practice problems\n- Recommend relevant courses and resources\n- Track progress and suggest improvements\n- Adapt to individual learning styles\n\n## Natural Conversations\n\nThe assistant understands natural language, so you can ask questions just like you would to a human tutor. No need for special commands or syntax.\n\n## Privacy First\n\nWe've built this with privacy in mind. All interactions are secure, and personal data is protected. The AI learns from patterns, not individual information.\n\n## Continuous Improvement\n\nThe assistant gets smarter over time, learning from millions of interactions to provide better answers and recommendations.\n\n## Free for All Users\n\nThis powerful tool is available to all learners at no additional cost. We believe AI should enhance education for everyone, not just those who can afford it.\n\n## Early Results\n\nBeta testers report higher engagement, better understanding, and faster progress. The assistant is already making a real difference.\n\nExperience the future of learning today!",
                "PRODUCT_LAUNCH",
                "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800"
        );
    }
    
    private void createPressRelease(String title, String slug, String excerpt, String content,
                                   String category, String imageUrl) {
        PressRelease release = new PressRelease();
        release.setTitle(title);
        release.setSlug(slug);
        release.setExcerpt(excerpt);
        release.setContent(content);
        release.setCategory(category);
        release.setStatus(PressRelease.Status.PUBLISHED);
        release.setReleaseDate(LocalDateTime.now().minusDays((long) (Math.random() * 60)));
        release.setFeaturedImageUrl(imageUrl);
        release.setViewCount((int) (Math.random() * 5000));
        release.setMetaTitle(title);
        release.setMetaDescription(excerpt);
        pressReleaseRepository.save(release);
    }
}
