-- Seed data for Course Platform
-- Run this after the database is set up

USE course_platform;

-- Insert Categories
INSERT INTO categories (id, name, slug, description, active, created_at, updated_at) VALUES
('11111111-1111-1111-1111-111111111111', 'Web Development', 'web-development', 'Learn to build modern websites and web applications', true, NOW(), NOW()),
('22222222-2222-2222-2222-222222222222', 'Mobile Development', 'mobile-development', 'Create iOS and Android applications', true, NOW(), NOW()),
('33333333-3333-3333-3333-333333333333', 'Data Science', 'data-science', 'Master data analysis and machine learning', true, NOW(), NOW()),
('44444444-4444-4444-4444-444444444444', 'Business', 'business', 'Develop business and entrepreneurship skills', true, NOW(), NOW()),
('55555555-5555-5555-5555-555555555555', 'Design', 'design', 'Learn UI/UX and graphic design', true, NOW(), NOW());

-- Insert Subscription Plans
INSERT INTO subscription_plans (id, name, slug, description, price, duration_days, trial_days, featured, max_courses, unlimited_access, active, created_at, updated_at) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Basic', 'basic', 'Perfect for beginners', 9.99, 30, 7, false, 5, false, true, NOW(), NOW()),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Pro', 'pro', 'For serious learners', 19.99, 30, 14, true, NULL, true, true, NOW(), NOW()),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Annual', 'annual', 'Best value - save 40%', 199.99, 365, 30, true, NULL, true, true, NOW(), NOW());

-- Insert Plan Features
INSERT INTO plan_features (plan_id, feature, display_order) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Access to 5 courses per month', 1),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Basic support', 2),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '7-day free trial', 3),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Unlimited course access', 1),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Priority support', 2),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Certificates of completion', 3),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '14-day free trial', 4),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Everything in Pro', 1),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Save 40% annually', 2),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '30-day money-back guarantee', 3),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Exclusive content', 4);

-- Update admin user bio
UPDATE users SET bio = 'Platform administrator and lead instructor with 10+ years of experience in software development and education.' WHERE email = 'admin@example.com';

-- Insert Sample Courses
INSERT INTO courses (id, title, slug, short_description, description, thumbnail_url, level, status, pricing_type, price, discount_price, language, duration_minutes, featured, instructor_id, category_id, created_at, updated_at) VALUES
-- Web Development Courses
('c0000001-0000-0000-0000-000000000001', 'Complete Web Development Bootcamp', 'complete-web-development-bootcamp', 
'Master HTML, CSS, JavaScript, React, Node.js and more', 
'Learn web development from scratch. This comprehensive course covers everything from HTML basics to advanced React and Node.js development. Build real-world projects and launch your career as a web developer.',
NULL, 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 3600, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'11111111-1111-1111-1111-111111111111', NOW(), NOW()),

('c0000002-0000-0000-0000-000000000002', 'Advanced React Patterns', 'advanced-react-patterns',
'Master advanced React concepts and patterns',
'Take your React skills to the next level. Learn advanced patterns, hooks, performance optimization, and state management with Redux and Context API.',
NULL, 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 79.99, 59.99, 'English', 1800, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'11111111-1111-1111-1111-111111111111', NOW(), NOW()),

('c0000003-0000-0000-0000-000000000003', 'Node.js API Development', 'nodejs-api-development',
'Build RESTful APIs with Node.js and Express',
'Learn to build scalable backend applications with Node.js, Express, MongoDB, and authentication. Deploy to production with confidence.',
NULL, 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2400, false,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'11111111-1111-1111-1111-111111111111', NOW(), NOW()),

-- Mobile Development
('c0000004-0000-0000-0000-000000000004', 'iOS Development with Swift', 'ios-development-swift',
'Create beautiful iOS apps from scratch',
'Learn iOS development with Swift and SwiftUI. Build real apps and publish them to the App Store.',
NULL, 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 69.99, 49.99, 'English', 3000, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'22222222-2222-2222-2222-222222222222', NOW(), NOW()),

('c0000005-0000-0000-0000-000000000005', 'React Native Complete Guide', 'react-native-complete-guide',
'Build cross-platform mobile apps',
'Master React Native and build apps for both iOS and Android with a single codebase.',
NULL, 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 64.99, 44.99, 'English', 2700, false,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'22222222-2222-2222-2222-222222222222', NOW(), NOW()),

-- Data Science
('c0000006-0000-0000-0000-000000000006', 'Python for Data Science', 'python-data-science',
'Learn Python, Pandas, NumPy, and Matplotlib',
'Master Python for data analysis. Learn to work with data using Pandas, NumPy, and create visualizations with Matplotlib and Seaborn.',
NULL, 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 2100, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'33333333-3333-3333-3333-333333333333', NOW(), NOW()),

('c0000007-0000-0000-0000-000000000007', 'Machine Learning A-Z', 'machine-learning-a-z',
'Complete machine learning course',
'Learn machine learning algorithms, build models, and deploy them. Covers supervised and unsupervised learning, neural networks, and more.',
NULL, 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 89.99, 69.99, 'English', 4200, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'33333333-3333-3333-3333-333333333333', NOW(), NOW()),

-- Business
('c0000008-0000-0000-0000-000000000008', 'Digital Marketing Masterclass', 'digital-marketing-masterclass',
'Master SEO, social media, and content marketing',
'Learn digital marketing from scratch. Master SEO, social media marketing, email marketing, and analytics.',
NULL, 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 54.99, 34.99, 'English', 2400, false,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'44444444-4444-4444-4444-444444444444', NOW(), NOW()),

('c0000009-0000-0000-0000-000000000009', 'Startup Fundamentals', 'startup-fundamentals',
'Launch and grow your startup',
'Learn how to validate ideas, build MVPs, raise funding, and scale your startup from experienced entrepreneurs.',
NULL, 'ALL_LEVELS', 'PUBLISHED', 'FREE', 0, NULL, 'English', 1800, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'44444444-4444-4444-4444-444444444444', NOW(), NOW()),

-- Design
('c0000010-0000-0000-0000-000000000010', 'UI/UX Design Complete Course', 'ui-ux-design-complete',
'Master user interface and experience design',
'Learn UI/UX design principles, Figma, user research, prototyping, and create stunning designs that users love.',
NULL, 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2700, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'55555555-5555-5555-5555-555555555555', NOW(), NOW()),

('c0000011-0000-0000-0000-000000000011', 'Graphic Design Fundamentals', 'graphic-design-fundamentals',
'Learn Adobe Creative Suite',
'Master Photoshop, Illustrator, and InDesign. Create professional graphics, logos, and marketing materials.',
NULL, 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 2100, false,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'55555555-5555-5555-5555-555555555555', NOW(), NOW()),

('c0000012-0000-0000-0000-000000000012', 'Introduction to Programming', 'intro-to-programming',
'Start your coding journey',
'Perfect for absolute beginners. Learn programming fundamentals with Python and build your first applications.',
NULL, 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 1500, true,
(SELECT id FROM users WHERE email = 'admin@example.com'),
'11111111-1111-1111-1111-111111111111', NOW(), NOW());

-- Insert Course Tags
INSERT INTO course_tags (course_id, tag) VALUES
('c0000001-0000-0000-0000-000000000001', 'HTML'),
('c0000001-0000-0000-0000-000000000001', 'CSS'),
('c0000001-0000-0000-0000-000000000001', 'JavaScript'),
('c0000001-0000-0000-0000-000000000001', 'React'),
('c0000001-0000-0000-0000-000000000001', 'Node.js'),
('c0000002-0000-0000-0000-000000000002', 'React'),
('c0000002-0000-0000-0000-000000000002', 'Hooks'),
('c0000002-0000-0000-0000-000000000002', 'Redux'),
('c0000003-0000-0000-0000-000000000003', 'Node.js'),
('c0000003-0000-0000-0000-000000000003', 'Express'),
('c0000003-0000-0000-0000-000000000003', 'MongoDB'),
('c0000003-0000-0000-0000-000000000003', 'API'),
('c0000004-0000-0000-0000-000000000004', 'Swift'),
('c0000004-0000-0000-0000-000000000004', 'iOS'),
('c0000004-0000-0000-0000-000000000004', 'SwiftUI'),
('c0000005-0000-0000-0000-000000000005', 'React Native'),
('c0000005-0000-0000-0000-000000000005', 'Mobile'),
('c0000006-0000-0000-0000-000000000006', 'Python'),
('c0000006-0000-0000-0000-000000000006', 'Pandas'),
('c0000006-0000-0000-0000-000000000006', 'Data Analysis'),
('c0000007-0000-0000-0000-000000000007', 'Machine Learning'),
('c0000007-0000-0000-0000-000000000007', 'AI'),
('c0000007-0000-0000-0000-000000000007', 'Python'),
('c0000008-0000-0000-0000-000000000008', 'Marketing'),
('c0000008-0000-0000-0000-000000000008', 'SEO'),
('c0000008-0000-0000-0000-000000000008', 'Social Media'),
('c0000009-0000-0000-0000-000000000009', 'Startup'),
('c0000009-0000-0000-0000-000000000009', 'Business'),
('c0000009-0000-0000-0000-000000000009', 'Entrepreneurship'),
('c0000010-0000-0000-0000-000000000010', 'UI/UX'),
('c0000010-0000-0000-0000-000000000010', 'Figma'),
('c0000010-0000-0000-0000-000000000010', 'Design'),
('c0000011-0000-0000-0000-000000000011', 'Photoshop'),
('c0000011-0000-0000-0000-000000000011', 'Illustrator'),
('c0000011-0000-0000-0000-000000000011', 'Design'),
('c0000012-0000-0000-0000-000000000012', 'Python'),
('c0000012-0000-0000-0000-000000000012', 'Programming'),
('c0000012-0000-0000-0000-000000000012', 'Beginner');

-- Insert Course Requirements
INSERT INTO course_requirements (course_id, requirement, display_order) VALUES
('c0000001-0000-0000-0000-000000000001', 'A computer with internet connection', 1),
('c0000001-0000-0000-0000-000000000001', 'No prior programming experience needed', 2),
('c0000002-0000-0000-0000-000000000002', 'Good understanding of React basics', 1),
('c0000002-0000-0000-0000-000000000002', 'JavaScript ES6+ knowledge', 2),
('c0000003-0000-0000-0000-000000000003', 'Basic JavaScript knowledge', 1),
('c0000003-0000-0000-0000-000000000003', 'Understanding of HTTP and REST', 2),
('c0000004-0000-0000-0000-000000000004', 'A Mac computer with Xcode installed', 1),
('c0000004-0000-0000-0000-000000000004', 'No prior programming experience needed', 2),
('c0000005-0000-0000-0000-000000000005', 'React knowledge required', 1),
('c0000005-0000-0000-0000-000000000005', 'JavaScript fundamentals', 2),
('c0000006-0000-0000-0000-000000000006', 'No prior experience needed', 1),
('c0000006-0000-0000-0000-000000000006', 'Basic computer skills', 2),
('c0000007-0000-0000-0000-000000000007', 'Python programming knowledge', 1),
('c0000007-0000-0000-0000-000000000007', 'Basic statistics understanding', 2),
('c0000008-0000-0000-0000-000000000008', 'No prior experience needed', 1),
('c0000008-0000-0000-0000-000000000008', 'Willingness to learn', 2),
('c0000009-0000-0000-0000-000000000009', 'An entrepreneurial mindset', 1),
('c0000009-0000-0000-0000-000000000009', 'No business experience required', 2),
('c0000010-0000-0000-0000-000000000010', 'No prior design experience needed', 1),
('c0000010-0000-0000-0000-000000000010', 'Figma account (free)', 2),
('c0000011-0000-0000-0000-000000000011', 'Adobe Creative Cloud subscription', 1),
('c0000011-0000-0000-0000-000000000011', 'No prior experience needed', 2),
('c0000012-0000-0000-0000-000000000012', 'A computer', 1),
('c0000012-0000-0000-0000-000000000012', 'Enthusiasm to learn', 2);

-- Insert Course Objectives
INSERT INTO course_objectives (course_id, objective, display_order) VALUES
('c0000001-0000-0000-0000-000000000001', 'Build responsive websites with HTML and CSS', 1),
('c0000001-0000-0000-0000-000000000001', 'Master JavaScript and modern ES6+ features', 2),
('c0000001-0000-0000-0000-000000000001', 'Create dynamic web apps with React', 3),
('c0000001-0000-0000-0000-000000000001', 'Build backend APIs with Node.js', 4),
('c0000002-0000-0000-0000-000000000002', 'Master React Hooks and custom hooks', 1),
('c0000002-0000-0000-0000-000000000002', 'Implement advanced state management', 2),
('c0000002-0000-0000-0000-000000000002', 'Optimize React application performance', 3),
('c0000003-0000-0000-0000-000000000003', 'Build RESTful APIs with Express', 1),
('c0000003-0000-0000-0000-000000000003', 'Implement authentication and authorization', 2),
('c0000003-0000-0000-0000-000000000003', 'Work with MongoDB and Mongoose', 3),
('c0000004-0000-0000-0000-000000000004', 'Build iOS apps with Swift and SwiftUI', 1),
('c0000004-0000-0000-0000-000000000004', 'Understand iOS design patterns', 2),
('c0000004-0000-0000-0000-000000000004', 'Publish apps to the App Store', 3),
('c0000005-0000-0000-0000-000000000005', 'Build cross-platform mobile apps', 1),
('c0000005-0000-0000-0000-000000000005', 'Master React Native components', 2),
('c0000005-0000-0000-0000-000000000005', 'Deploy to iOS and Android', 3),
('c0000006-0000-0000-0000-000000000006', 'Master Python programming basics', 1),
('c0000006-0000-0000-0000-000000000006', 'Analyze data with Pandas', 2),
('c0000006-0000-0000-0000-000000000006', 'Create data visualizations', 3),
('c0000007-0000-0000-0000-000000000007', 'Understand ML algorithms', 1),
('c0000007-0000-0000-0000-000000000007', 'Build and train models', 2),
('c0000007-0000-0000-0000-000000000007', 'Deploy ML models to production', 3),
('c0000008-0000-0000-0000-000000000008', 'Master SEO techniques', 1),
('c0000008-0000-0000-0000-000000000008', 'Create effective social media campaigns', 2),
('c0000008-0000-0000-0000-000000000008', 'Analyze marketing metrics', 3),
('c0000009-0000-0000-0000-000000000009', 'Validate business ideas', 1),
('c0000009-0000-0000-0000-000000000009', 'Build an MVP', 2),
('c0000009-0000-0000-0000-000000000009', 'Understand startup funding', 3),
('c0000010-0000-0000-0000-000000000010', 'Master UI/UX design principles', 1),
('c0000010-0000-0000-0000-000000000010', 'Create prototypes in Figma', 2),
('c0000010-0000-0000-0000-000000000010', 'Conduct user research', 3),
('c0000011-0000-0000-0000-000000000011', 'Master Photoshop tools', 1),
('c0000011-0000-0000-0000-000000000011', 'Create vector graphics in Illustrator', 2),
('c0000011-0000-0000-0000-000000000011', 'Design marketing materials', 3),
('c0000012-0000-0000-0000-000000000012', 'Understand programming fundamentals', 1),
('c0000012-0000-0000-0000-000000000012', 'Write Python code', 2),
('c0000012-0000-0000-0000-000000000012', 'Build simple applications', 3);

-- Update course statistics
UPDATE courses SET 
  total_enrollments = FLOOR(RAND() * 5000) + 100,
  average_rating = ROUND(4.0 + (RAND() * 1.0), 1),
  total_ratings = FLOOR(RAND() * 1000) + 50
WHERE status = 'PUBLISHED';

SELECT 'Database seeded successfully!' as message;
