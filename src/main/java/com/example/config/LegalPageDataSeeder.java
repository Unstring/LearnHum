package com.example.config;

import com.example.entity.LegalPage;
import com.example.repository.LegalPageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@Order(9)
@RequiredArgsConstructor
@Slf4j
public class LegalPageDataSeeder implements CommandLineRunner {
    
    private final LegalPageRepository legalPageRepository;
    
    @Override
    public void run(String... args) {
        if (legalPageRepository.count() == 0) {
            log.info("Seeding legal pages...");
            seedLegalPages();
            log.info("Legal pages seeded successfully");
        }
    }
    
    private void seedLegalPages() {
        // Terms of Service
        createLegalPage(
                LegalPage.PageType.TERMS_OF_SERVICE,
                "Terms of Service",
                "terms",
                "# Terms of Service\n\n**Last Updated: January 8, 2026**\n\n## 1. Acceptance of Terms\n\nBy accessing and using LearnHub, you accept and agree to be bound by the terms and provision of this agreement.\n\n## 2. Use License\n\n### 2.1 Permission\nPermission is granted to temporarily access the materials on LearnHub for personal, non-commercial transitory viewing only.\n\n### 2.2 Restrictions\nYou may not:\n- Modify or copy the materials\n- Use the materials for any commercial purpose\n- Attempt to decompile or reverse engineer any software\n- Remove any copyright or proprietary notations\n- Transfer the materials to another person\n\n## 3. User Accounts\n\n### 3.1 Registration\nYou must register for an account to access certain features. You agree to:\n- Provide accurate, current information\n- Maintain the security of your password\n- Accept responsibility for all activities under your account\n\n### 3.2 Account Termination\nWe reserve the right to terminate accounts that violate these terms.\n\n## 4. Course Content\n\n### 4.1 Access\nPurchased courses grant you lifetime access unless otherwise specified.\n\n### 4.2 Restrictions\nYou may not:\n- Share your account credentials\n- Download or distribute course materials\n- Use content for commercial purposes\n\n## 5. Intellectual Property\n\nAll content, features, and functionality are owned by LearnHub and protected by international copyright, trademark, and other intellectual property laws.\n\n## 6. User Content\n\n### 6.1 Responsibility\nYou are responsible for any content you post, including comments, reviews, and forum posts.\n\n### 6.2 License Grant\nBy posting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, and distribute your content.\n\n## 7. Prohibited Activities\n\nYou agree not to:\n- Violate any laws or regulations\n- Infringe on intellectual property rights\n- Transmit harmful code or viruses\n- Harass or harm other users\n- Impersonate others\n- Collect user information\n\n## 8. Disclaimers\n\n### 8.1 Content Accuracy\nWe strive for accuracy but do not warrant that course content is error-free or complete.\n\n### 8.2 No Warranties\nThe service is provided \"as is\" without warranties of any kind.\n\n## 9. Limitation of Liability\n\nLearnHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of the service.\n\n## 10. Refund Policy\n\nRefer to our separate Refund Policy for details on course refunds.\n\n## 11. Changes to Terms\n\nWe reserve the right to modify these terms at any time. Continued use after changes constitutes acceptance.\n\n## 12. Governing Law\n\nThese terms are governed by the laws of the jurisdiction in which LearnHub operates.\n\n## 13. Contact Information\n\nFor questions about these Terms, contact us at:\n- Email: legal@learnhub.com\n- Address: 123 Learning Street, San Francisco, CA 94105\n\n---\n\n*By using LearnHub, you acknowledge that you have read and understood these Terms of Service.*",
                "1.0"
        );
        
        // Privacy Policy
        createLegalPage(
                LegalPage.PageType.PRIVACY_POLICY,
                "Privacy Policy",
                "privacy",
                "# Privacy Policy\n\n**Effective Date: January 8, 2026**\n\n## 1. Introduction\n\nLearnHub (\"we\", \"our\", \"us\") respects your privacy and is committed to protecting your personal data.\n\n## 2. Information We Collect\n\n### 2.1 Information You Provide\n- Account information (name, email, password)\n- Profile information\n- Payment information\n- Course progress and completion data\n- Communications with us\n\n### 2.2 Automatically Collected Information\n- Device information\n- Log data (IP address, browser type)\n- Cookies and similar technologies\n- Usage data (pages visited, time spent)\n\n## 3. How We Use Your Information\n\nWe use your information to:\n- Provide and improve our services\n- Process transactions\n- Send course updates and notifications\n- Personalize your experience\n- Analyze usage patterns\n- Prevent fraud and ensure security\n- Comply with legal obligations\n\n## 4. Information Sharing\n\n### 4.1 We Share Information With:\n- Service providers (payment processors, hosting)\n- Analytics providers\n- Course instructors (limited data)\n\n### 4.2 We Do Not:\n- Sell your personal information\n- Share data for marketing without consent\n\n## 5. Data Security\n\nWe implement appropriate security measures including:\n- Encryption of sensitive data\n- Secure servers\n- Regular security audits\n- Access controls\n\n## 6. Your Rights\n\nYou have the right to:\n- Access your personal data\n- Correct inaccurate data\n- Request deletion of your data\n- Object to processing\n- Data portability\n- Withdraw consent\n\n## 7. Cookies\n\nWe use cookies to:\n- Remember your preferences\n- Analyze site traffic\n- Personalize content\n\nSee our Cookie Policy for details.\n\n## 8. Third-Party Links\n\nOur service may contain links to third-party websites. We are not responsible for their privacy practices.\n\n## 9. Children's Privacy\n\nOur service is not intended for children under 13. We do not knowingly collect data from children.\n\n## 10. International Data Transfers\n\nYour data may be transferred to and processed in countries other than your own.\n\n## 11. Data Retention\n\nWe retain your data as long as necessary to provide services and comply with legal obligations.\n\n## 12. Changes to Privacy Policy\n\nWe may update this policy. We will notify you of significant changes.\n\n## 13. Contact Us\n\nFor privacy concerns, contact:\n- Email: privacy@learnhub.com\n- Data Protection Officer: dpo@learnhub.com\n\n---\n\n*Last reviewed: January 8, 2026*",
                "1.0"
        );
        
        // Cookie Policy
        createLegalPage(
                LegalPage.PageType.COOKIE_POLICY,
                "Cookie Policy",
                "cookies",
                "# Cookie Policy\n\n**Last Updated: January 8, 2026**\n\n## 1. What Are Cookies?\n\nCookies are small text files stored on your device when you visit our website.\n\n## 2. Types of Cookies We Use\n\n### 2.1 Essential Cookies\nRequired for the website to function properly:\n- Authentication cookies\n- Security cookies\n- Load balancing cookies\n\n### 2.2 Functional Cookies\nEnhance your experience:\n- Language preferences\n- Theme preferences\n- Recently viewed courses\n\n### 2.3 Analytics Cookies\nHelp us understand usage:\n- Google Analytics\n- Page view tracking\n- User behavior analysis\n\n### 2.4 Marketing Cookies\nUsed for advertising:\n- Retargeting pixels\n- Conversion tracking\n- Social media integration\n\n## 3. Third-Party Cookies\n\nWe use services that may set cookies:\n- Google Analytics\n- Payment processors\n- Social media platforms\n\n## 4. Managing Cookies\n\n### 4.1 Browser Settings\nYou can control cookies through your browser settings.\n\n### 4.2 Opt-Out Tools\nUse opt-out tools for analytics and advertising cookies.\n\n### 4.3 Impact of Disabling\nDisabling cookies may affect functionality.\n\n## 5. Cookie Duration\n\n- Session cookies: Deleted when you close your browser\n- Persistent cookies: Remain for a set period\n\n## 6. Updates to Cookie Policy\n\nWe may update this policy to reflect changes in technology or regulations.\n\n## 7. Contact Us\n\nQuestions about cookies?\n- Email: privacy@learnhub.com\n\n---\n\n*By continuing to use our website, you consent to our use of cookies.*",
                "1.0"
        );
        
        // Refund Policy
        createLegalPage(
                LegalPage.PageType.REFUND_POLICY,
                "Refund Policy",
                "refunds",
                "# Refund Policy\n\n**Effective Date: January 8, 2026**\n\n## 1. 30-Day Money-Back Guarantee\n\nWe offer a 30-day money-back guarantee on all course purchases.\n\n## 2. Eligibility\n\n### 2.1 You Are Eligible If:\n- You purchased within the last 30 days\n- You completed less than 30% of the course\n- This is your first refund request for this course\n\n### 2.2 You Are Not Eligible If:\n- More than 30 days have passed\n- You completed more than 30% of the course\n- You previously received a refund for this course\n- You violated our Terms of Service\n\n## 3. Refund Process\n\n### 3.1 How to Request\n1. Log into your account\n2. Go to \"My Purchases\"\n3. Click \"Request Refund\"\n4. Provide a brief reason (optional)\n\n### 3.2 Processing Time\n- Refunds are processed within 5-7 business days\n- Funds return to original payment method\n- Bank processing may take additional time\n\n## 4. Subscription Refunds\n\n### 4.1 Monthly Subscriptions\n- Cancel anytime\n- No refunds for partial months\n- Access continues until period ends\n\n### 4.2 Annual Subscriptions\n- 30-day money-back guarantee\n- Pro-rated refunds after 30 days (at our discretion)\n\n## 5. Special Circumstances\n\n### 5.1 Technical Issues\nIf you experience technical problems:\n- Contact support first\n- We'll work to resolve the issue\n- Refund available if unresolved\n\n### 5.2 Course Quality\nIf course quality doesn't meet expectations:\n- Provide specific feedback\n- We may offer alternative courses\n- Refund available if unsatisfied\n\n## 6. Exceptions\n\n### 6.1 No Refunds For:\n- Promotional or discounted purchases (unless legally required)\n- Courses accessed through corporate/group licenses\n- Courses marked as \"non-refundable\"\n- Gift purchases (recipient can request refund)\n\n## 7. Abuse Prevention\n\nWe reserve the right to:\n- Deny refunds for abuse\n- Suspend accounts with excessive refund requests\n- Investigate suspicious patterns\n\n## 8. Partial Refunds\n\nIn some cases, we may offer:\n- Course credit\n- Partial refunds\n- Alternative courses\n\n## 9. Contact Us\n\nRefund questions?\n- Email: refunds@learnhub.com\n- Support: support@learnhub.com\n- Response time: 24-48 hours\n\n---\n\n*We want you to be satisfied with your purchase. If you have concerns, please contact us.*",
                "1.0"
        );
        
        // Accessibility Statement
        createLegalPage(
                LegalPage.PageType.ACCESSIBILITY_STATEMENT,
                "Accessibility Statement",
                "accessibility",
                "# Accessibility Statement\n\n**Last Updated: January 8, 2026**\n\n## 1. Our Commitment\n\nLearnHub is committed to ensuring digital accessibility for people with disabilities.\n\n## 2. Conformance Status\n\nWe strive to conform to WCAG 2.1 Level AA standards.\n\n## 3. Accessibility Features\n\n### 3.1 Website Features\n- Keyboard navigation support\n- Screen reader compatibility\n- Alternative text for images\n- Sufficient color contrast\n- Resizable text\n- Clear heading structure\n- Skip navigation links\n\n### 3.2 Video Content\n- Closed captions\n- Transcripts available\n- Audio descriptions (where applicable)\n\n### 3.3 Course Materials\n- Accessible PDF documents\n- Alternative formats available\n- Clear, simple language\n\n## 4. Assistive Technologies\n\nOur platform works with:\n- Screen readers (JAWS, NVDA, VoiceOver)\n- Screen magnification software\n- Speech recognition software\n- Alternative input devices\n\n## 5. Known Limitations\n\nWe are aware of some limitations:\n- Some third-party content may not be fully accessible\n- Older course materials being updated\n- Some interactive elements being improved\n\n## 6. Ongoing Efforts\n\nWe continuously work to improve accessibility:\n- Regular accessibility audits\n- User testing with assistive technologies\n- Staff training on accessibility\n- Updating content and features\n\n## 7. Third-Party Content\n\nSome course content is created by instructors. We:\n- Provide accessibility guidelines\n- Review content for compliance\n- Work with instructors to improve accessibility\n\n## 8. Feedback and Assistance\n\n### 8.1 Report Issues\nIf you encounter accessibility barriers:\n- Email: accessibility@learnhub.com\n- Phone: 1-800-LEARN-HUB\n- Response time: 2 business days\n\n### 8.2 Alternative Formats\nRequest alternative formats:\n- Large print\n- Audio versions\n- Simplified versions\n\n## 9. Accommodation Requests\n\nNeed specific accommodations?\n- Contact us before enrolling\n- We'll work to meet your needs\n- No additional cost for accommodations\n\n## 10. Technical Specifications\n\nOur website relies on:\n- HTML5\n- WAI-ARIA\n- CSS3\n- JavaScript (with graceful degradation)\n\n## 11. Assessment and Testing\n\nWe conduct:\n- Automated accessibility testing\n- Manual testing with assistive technologies\n- User testing with people with disabilities\n- Third-party accessibility audits\n\n## 12. Formal Complaints\n\nIf you're not satisfied with our response:\n- Contact our Accessibility Coordinator\n- File a formal complaint\n- We'll investigate and respond within 10 business days\n\n## 13. Contact Information\n\nAccessibility Coordinator:\n- Email: accessibility@learnhub.com\n- Phone: 1-800-LEARN-HUB\n- Mail: 123 Learning Street, San Francisco, CA 94105\n\n---\n\n*We welcome your feedback on the accessibility of LearnHub.*",
                "1.0"
        );
    }
    
    private void createLegalPage(LegalPage.PageType pageType, String title, String slug, String content, String version) {
        LegalPage page = LegalPage.builder()
                .pageType(pageType)
                .title(title)
                .slug(slug)
                .content(content)
                .version(version)
                .effectiveDate(LocalDateTime.now())
                .lastReviewedDate(LocalDateTime.now())
                .isActive(true)
                .metaTitle(title + " | LearnHub")
                .metaDescription("Read our " + title.toLowerCase() + " to understand your rights and our practices.")
                .build();
        legalPageRepository.save(page);
    }
}
