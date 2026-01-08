package com.example.config;

import com.example.entity.JobPosting;
import com.example.repository.JobPostingRepository;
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
public class JobPostingDataSeeder implements CommandLineRunner {
    
    private final JobPostingRepository jobPostingRepository;
    
    @Override
    public void run(String... args) {
        if (jobPostingRepository.count() == 0) {
            log.info("Seeding job postings...");
            seedJobs();
            log.info("Job postings seeded successfully");
        }
    }
    
    private void seedJobs() {
        createJob(
                "Senior Full Stack Engineer",
                "senior-full-stack-engineer",
                "Engineering",
                "Remote",
                "Full-time",
                "Senior",
                "We're looking for an experienced Full Stack Engineer to join our growing engineering team. You'll work on building scalable features for our learning platform using modern technologies.",
                "- Design and implement new features for our web application\n- Write clean, maintainable, and well-tested code\n- Collaborate with product managers and designers\n- Mentor junior engineers\n- Participate in code reviews and technical discussions\n- Optimize application performance and scalability",
                "- 5+ years of professional software development experience\n- Strong proficiency in React, TypeScript, and Node.js\n- Experience with PostgreSQL or MySQL\n- Solid understanding of RESTful APIs and microservices\n- Experience with cloud platforms (AWS, GCP, or Azure)\n- Strong problem-solving and communication skills",
                "- Experience with Spring Boot or Java\n- Knowledge of Docker and Kubernetes\n- Familiarity with CI/CD pipelines\n- Open source contributions\n- Experience in EdTech or SaaS products",
                "- Competitive salary with equity options\n- Health, dental, and vision insurance\n- Flexible working hours and remote-first culture\n- Annual learning and development budget\n- Home office setup allowance\n- Unlimited PTO policy",
                "$120,000 - $180,000",
                true,
                true
        );
        
        createJob(
                "Product Designer",
                "product-designer",
                "Design",
                "San Francisco, CA / Remote",
                "Full-time",
                "Mid",
                "Join our design team to create beautiful, intuitive experiences for millions of learners worldwide. You'll work closely with product managers and engineers to shape the future of online education.",
                "- Design user interfaces for web and mobile applications\n- Create wireframes, prototypes, and high-fidelity mockups\n- Conduct user research and usability testing\n- Maintain and evolve our design system\n- Collaborate with engineers to ensure design quality\n- Present design concepts to stakeholders",
                "- 3+ years of product design experience\n- Strong portfolio demonstrating UX/UI skills\n- Proficiency in Figma or similar design tools\n- Understanding of user-centered design principles\n- Experience with design systems\n- Excellent communication and collaboration skills",
                "- Experience in EdTech or consumer products\n- Motion design or animation skills\n- Basic HTML/CSS knowledge\n- Experience with user research methodologies\n- Illustration skills",
                "- Competitive salary with equity\n- Comprehensive health benefits\n- Remote-first with optional office space\n- Professional development budget\n- Latest design tools and equipment\n- Flexible schedule",
                "$90,000 - $140,000",
                true,
                false
        );
        
        createJob(
                "DevOps Engineer",
                "devops-engineer",
                "Engineering",
                "Remote",
                "Full-time",
                "Mid",
                "We're seeking a DevOps Engineer to help us scale our infrastructure and improve our deployment processes. You'll work on maintaining and optimizing our cloud infrastructure to support millions of users.",
                "- Manage and optimize cloud infrastructure (AWS/GCP)\n- Implement and maintain CI/CD pipelines\n- Monitor system performance and reliability\n- Automate deployment and scaling processes\n- Ensure security best practices\n- Respond to incidents and troubleshoot issues",
                "- 3+ years of DevOps or SRE experience\n- Strong knowledge of AWS or GCP\n- Experience with Docker and Kubernetes\n- Proficiency in scripting (Python, Bash, or similar)\n- Understanding of networking and security\n- Experience with monitoring tools (Prometheus, Grafana, etc.)",
                "- Terraform or CloudFormation experience\n- Experience with service mesh (Istio, Linkerd)\n- Knowledge of database administration\n- Experience with log aggregation systems\n- Certifications (AWS, GCP, or Kubernetes)",
                "- Competitive compensation package\n- Full health benefits\n- Work from anywhere\n- Learning budget for certifications\n- Latest tech equipment\n- Flexible hours",
                "$100,000 - $160,000",
                true,
                false
        );
        
        createJob(
                "Content Marketing Manager",
                "content-marketing-manager",
                "Marketing",
                "Remote",
                "Full-time",
                "Mid",
                "Drive our content strategy and create engaging stories about education and learning. You'll be responsible for building our brand voice and reaching millions of learners through compelling content.",
                "- Develop and execute content marketing strategy\n- Create blog posts, case studies, and whitepapers\n- Manage social media content calendar\n- Collaborate with product and design teams\n- Analyze content performance and optimize\n- Build relationships with industry influencers",
                "- 4+ years of content marketing experience\n- Excellent writing and editing skills\n- Experience with SEO and content optimization\n- Understanding of analytics and metrics\n- Strong project management skills\n- Experience with content management systems",
                "- Experience in EdTech or SaaS\n- Video content creation skills\n- Email marketing experience\n- Basic design skills\n- Experience with marketing automation tools",
                "- Competitive salary\n- Health and wellness benefits\n- Remote work flexibility\n- Professional development opportunities\n- Creative freedom\n- Collaborative team environment",
                "$80,000 - $120,000",
                true,
                false
        );
        
        createJob(
                "Customer Success Manager",
                "customer-success-manager",
                "Customer Success",
                "New York, NY / Remote",
                "Full-time",
                "Mid",
                "Help our enterprise customers succeed and grow with our platform. You'll be the primary point of contact for key accounts, ensuring they get maximum value from our learning platform.",
                "- Manage relationships with enterprise customers\n- Drive product adoption and engagement\n- Conduct training sessions and webinars\n- Identify upsell and expansion opportunities\n- Gather customer feedback for product team\n- Resolve customer issues and concerns",
                "- 3+ years of customer success experience\n- Experience with B2B SaaS products\n- Strong communication and presentation skills\n- Ability to understand technical products\n- Data-driven approach to customer success\n- Experience with CRM systems (Salesforce, HubSpot)",
                "- Experience in EdTech or learning platforms\n- Technical background or certifications\n- Experience with customer success tools\n- Project management skills\n- Multilingual abilities",
                "- Competitive base salary plus commission\n- Comprehensive benefits package\n- Hybrid or remote work options\n- Career growth opportunities\n- Travel opportunities\n- Team events and offsites",
                "$70,000 - $110,000 + commission",
                true,
                false
        );
        
        createJob(
                "Data Scientist",
                "data-scientist",
                "Data",
                "Remote",
                "Full-time",
                "Senior",
                "Use data to improve learning outcomes and personalize experiences for millions of learners. You'll work on machine learning models, analytics, and data-driven product features.",
                "- Build and deploy machine learning models\n- Analyze user behavior and learning patterns\n- Develop recommendation systems\n- Create dashboards and reports for stakeholders\n- Collaborate with product and engineering teams\n- Conduct A/B tests and experiments",
                "- 4+ years of data science experience\n- Strong proficiency in Python and SQL\n- Experience with ML frameworks (TensorFlow, PyTorch, scikit-learn)\n- Statistical analysis and experimentation skills\n- Experience with big data tools (Spark, Hadoop)\n- Strong communication skills",
                "- PhD in relevant field\n- Experience in EdTech or personalization\n- Knowledge of NLP and recommendation systems\n- Experience with cloud ML platforms\n- Published research or papers",
                "- Competitive salary with equity\n- Full benefits package\n- Remote-first culture\n- Conference and learning budget\n- Latest hardware and tools\n- Flexible schedule",
                "$130,000 - $190,000",
                true,
                true
        );
    }
    
    private void createJob(String title, String slug, String department, String location,
                          String type, String level, String description, String responsibilities,
                          String requirements, String niceToHave, String benefits,
                          String salaryRange, boolean isActive, boolean isFeatured) {
        JobPosting job = new JobPosting();
        job.setTitle(title);
        job.setSlug(slug);
        job.setDepartment(department);
        job.setLocation(location);
        job.setType(type);
        job.setLevel(level);
        job.setDescription(description);
        job.setResponsibilities(responsibilities);
        job.setRequirements(requirements);
        job.setNiceToHave(niceToHave);
        job.setBenefits(benefits);
        job.setSalaryRange(salaryRange);
        job.setIsActive(isActive);
        job.setIsFeatured(isFeatured);
        job.setApplicationCount(0);
        job.setPostedAt(LocalDateTime.now().minusDays((long) (Math.random() * 30)));
        job.setClosingAt(LocalDateTime.now().plusDays(60));
        jobPostingRepository.save(job);
    }
}
