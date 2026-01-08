-- Seed data for Course Platform
USE course_platform;

-- Insert Categories using UUID_TO_BIN
INSERT INTO categories (id, name, slug, description, active, display_order, created_at, updated_at, deleted) VALUES
(UUID_TO_BIN(UUID()), 'Web Development', 'web-development', 'Learn to build modern websites', 1, 1, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Mobile Development', 'mobile-development', 'Create mobile applications', 1, 2, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Data Science', 'data-science', 'Master data analysis', 1, 3, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Business', 'business', 'Business skills', 1, 4, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Design', 'design', 'UI/UX and graphic design', 1, 5, NOW(), NOW(), 0);

-- Get category IDs
SET @cat_web = (SELECT id FROM categories WHERE slug = 'web-development');
SET @cat_mobile = (SELECT id FROM categories WHERE slug = 'mobile-development');
SET @cat_data = (SELECT id FROM categories WHERE slug = 'data-science');
SET @cat_business = (SELECT id FROM categories WHERE slug = 'business');
SET @cat_design = (SELECT id FROM categories WHERE slug = 'design');

-- Insert Subscription Plans
INSERT INTO subscription_plans (id, name, slug, description, price, duration_days, trial_days, featured, max_courses, unlimited_access, active, created_at, updated_at, deleted) VALUES
(UUID_TO_BIN(UUID()), 'Basic', 'basic', 'Perfect for beginners', 9.99, 30, 7, 0, 5, 0, 1, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Pro', 'pro', 'For serious learners', 19.99, 30, 14, 1, NULL, 1, 1, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Annual', 'annual', 'Best value - save 40%', 199.99, 365, 30, 1, NULL, 1, 1, NOW(), NOW(), 0);

-- Get plan IDs
SET @plan_basic = (SELECT id FROM subscription_plans WHERE slug = 'basic');
SET @plan_pro = (SELECT id FROM subscription_plans WHERE slug = 'pro');
SET @plan_annual = (SELECT id FROM subscription_plans WHERE slug = 'annual');

-- Insert Plan Features
INSERT INTO plan_features (plan_id, feature, display_order) VALUES
(@plan_basic, 'Access to 5 courses per month', 1),
(@plan_basic, 'Basic support', 2),
(@plan_basic, '7-day free trial', 3),
(@plan_pro, 'Unlimited course access', 1),
(@plan_pro, 'Priority support', 2),
(@plan_pro, 'Certificates of completion', 3),
(@plan_pro, '14-day free trial', 4),
(@plan_annual, 'Everything in Pro', 1),
(@plan_annual, 'Save 40% annually', 2),
(@plan_annual, '30-day money-back guarantee', 3),
(@plan_annual, 'Exclusive content', 4);

-- Update admin user
UPDATE users SET bio = 'Platform administrator with 10+ years of experience in software development and education' WHERE email = 'admin@example.com';

-- Get admin ID
SET @admin_id = (SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1);

-- Insert Courses
INSERT INTO courses (id, title, slug, short_description, description, level, status, pricing_type, price, discount_price, language, duration_minutes, featured, instructor_id, category_id, created_at, updated_at, deleted) VALUES
(UUID_TO_BIN(UUID()), 'Complete Web Development Bootcamp', 'complete-web-development', 'Master HTML, CSS, JavaScript, React, Node.js', 'Learn web development from scratch with this comprehensive bootcamp', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 3600, 1, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Advanced React Patterns', 'advanced-react', 'Master advanced React concepts', 'Take your React skills to the next level', 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 79.99, 59.99, 'English', 1800, 1, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Node.js API Development', 'nodejs-api', 'Build RESTful APIs with Node.js', 'Learn backend development with Node.js and Express', 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2400, 0, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'iOS Development with Swift', 'ios-development', 'Create beautiful iOS apps', 'Learn iOS development with Swift and SwiftUI', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 69.99, 49.99, 'English', 3000, 1, @admin_id, @cat_mobile, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'React Native Complete Guide', 'react-native', 'Build cross-platform mobile apps', 'Master React Native for iOS and Android', 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 64.99, 44.99, 'English', 2700, 0, @admin_id, @cat_mobile, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Python for Data Science', 'python-data-science', 'Learn Python, Pandas, NumPy', 'Master Python for data analysis and visualization', 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 2100, 1, @admin_id, @cat_data, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Machine Learning A-Z', 'machine-learning', 'Complete machine learning course', 'Learn ML algorithms and build models', 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 89.99, 69.99, 'English', 4200, 1, @admin_id, @cat_data, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Digital Marketing Masterclass', 'digital-marketing', 'Master SEO and social media', 'Complete digital marketing course', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 54.99, 34.99, 'English', 2400, 0, @admin_id, @cat_business, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Startup Fundamentals', 'startup-fundamentals', 'Launch and grow your startup', 'Learn how to build a successful startup', 'ALL_LEVELS', 'PUBLISHED', 'FREE', 0, NULL, 'English', 1800, 1, @admin_id, @cat_business, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'UI/UX Design Complete Course', 'ui-ux-design', 'Master user interface design', 'Learn UI/UX design with Figma', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2700, 1, @admin_id, @cat_design, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Graphic Design Fundamentals', 'graphic-design', 'Learn Adobe Creative Suite', 'Master Photoshop and Illustrator', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 2100, 0, @admin_id, @cat_design, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Introduction to Programming', 'intro-programming', 'Start your coding journey', 'Perfect for absolute beginners', 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 1500, 1, @admin_id, @cat_web, NOW(), NOW(), 0);

-- Update course statistics
UPDATE courses SET 
  total_enrollments = FLOOR(RAND() * 5000) + 100,
  average_rating = ROUND(4.0 + (RAND() * 1.0), 1),
  total_ratings = FLOOR(RAND() * 1000) + 50
WHERE status = 'PUBLISHED';

SELECT 'Database seeded successfully!' as message;
SELECT CONCAT('Created ', COUNT(*), ' courses') as courses_created FROM courses;
SELECT CONCAT('Created ', COUNT(*), ' categories') as categories_created FROM categories;
SELECT CONCAT('Created ', COUNT(*), ' subscription plans') as plans_created FROM subscription_plans;
