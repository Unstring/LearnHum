-- Seed data for Course Platform
USE course_platform;

-- Insert Categories
SET @cat_web = UUID();
SET @cat_mobile = UUID();
SET @cat_data = UUID();
SET @cat_business = UUID();
SET @cat_design = UUID();

INSERT INTO categories (id, name, slug, description, active, created_at, updated_at) VALUES
(@cat_web, 'Web Development', 'web-development', 'Learn to build modern websites', true, NOW(), NOW()),
(@cat_mobile, 'Mobile Development', 'mobile-development', 'Create mobile applications', true, NOW(), NOW()),
(@cat_data, 'Data Science', 'data-science', 'Master data analysis', true, NOW(), NOW()),
(@cat_business, 'Business', 'business', 'Business skills', true, NOW(), NOW()),
(@cat_design, 'Design', 'design', 'UI/UX and graphic design', true, NOW(), NOW());

-- Insert Subscription Plans
SET @plan_basic = UUID();
SET @plan_pro = UUID();
SET @plan_annual = UUID();

INSERT INTO subscription_plans (id, name, slug, description, price, duration_days, trial_days, featured, max_courses, unlimited_access, active, created_at, updated_at) VALUES
(@plan_basic, 'Basic', 'basic', 'Perfect for beginners', 9.99, 30, 7, false, 5, false, true, NOW(), NOW()),
(@plan_pro, 'Pro', 'pro', 'For serious learners', 19.99, 30, 14, true, NULL, true, true, NOW(), NOW()),
(@plan_annual, 'Annual', 'annual', 'Best value', 199.99, 365, 30, true, NULL, true, true, NOW(), NOW());

-- Insert Plan Features
INSERT INTO plan_features (plan_id, feature, display_order) VALUES
(@plan_basic, 'Access to 5 courses per month', 1),
(@plan_basic, 'Basic support', 2),
(@plan_basic, '7-day free trial', 3),
(@plan_pro, 'Unlimited course access', 1),
(@plan_pro, 'Priority support', 2),
(@plan_pro, 'Certificates', 3),
(@plan_pro, '14-day free trial', 4),
(@plan_annual, 'Everything in Pro', 1),
(@plan_annual, 'Save 40% annually', 2),
(@plan_annual, '30-day money-back guarantee', 3);

-- Update admin user
UPDATE users SET bio = 'Platform administrator with 10+ years experience' WHERE email = 'admin@example.com';

-- Get admin ID
SET @admin_id = (SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1);

-- Insert Courses
SET @c1 = UUID();
SET @c2 = UUID();
SET @c3 = UUID();
SET @c4 = UUID();
SET @c5 = UUID();
SET @c6 = UUID();

INSERT INTO courses (id, title, slug, short_description, description, level, status, pricing_type, price, discount_price, language, duration_minutes, featured, instructor_id, category_id, created_at, updated_at) VALUES
(@c1, 'Complete Web Development', 'complete-web-dev', 'Master HTML, CSS, JS, React', 'Full stack web development course', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 3600, true, @admin_id, @cat_web, NOW(), NOW()),
(@c2, 'Advanced React', 'advanced-react', 'Master React patterns', 'Advanced React course', 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 79.99, 59.99, 'English', 1800, true, @admin_id, @cat_web, NOW(), NOW()),
(@c3, 'Node.js API', 'nodejs-api', 'Build REST APIs', 'Backend development', 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2400, false, @admin_id, @cat_web, NOW(), NOW()),
(@c4, 'iOS Development', 'ios-dev', 'Create iOS apps', 'iOS with Swift', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 69.99, 49.99, 'English', 3000, true, @admin_id, @cat_mobile, NOW(), NOW()),
(@c5, 'Python Data Science', 'python-data', 'Learn Python for data', 'Data analysis with Python', 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 2100, true, @admin_id, @cat_data, NOW(), NOW()),
(@c6, 'UI/UX Design', 'ui-ux-design', 'Master design', 'Complete design course', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2700, true, @admin_id, @cat_design, NOW(), NOW());

-- Update stats
UPDATE courses SET 
  total_enrollments = FLOOR(RAND() * 5000) + 100,
  average_rating = ROUND(4.0 + (RAND() * 1.0), 1),
  total_ratings = FLOOR(RAND() * 1000) + 50
WHERE status = 'PUBLISHED';

SELECT 'Seeded successfully!' as message;
