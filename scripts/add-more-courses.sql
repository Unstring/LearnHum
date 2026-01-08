USE course_platform;

SET @admin_id = (SELECT id FROM users WHERE email = 'admin@example.com' LIMIT 1);
SET @cat_web = (SELECT id FROM categories WHERE slug = 'web-development');
SET @cat_mobile = (SELECT id FROM categories WHERE slug = 'mobile-development');
SET @cat_data = (SELECT id FROM categories WHERE slug = 'data-science');
SET @cat_business = (SELECT id FROM categories WHERE slug = 'business');
SET @cat_design = (SELECT id FROM categories WHERE slug = 'design');

-- Add more courses
INSERT INTO courses (id, title, slug, short_description, description, level, status, pricing_type, price, discount_price, language, duration_minutes, featured, instructor_id, category_id, created_at, updated_at, deleted) VALUES
(UUID_TO_BIN(UUID()), 'Complete Web Development Bootcamp', 'complete-web-development', 'Master HTML, CSS, JavaScript, React, Node.js', 'Learn web development from scratch with this comprehensive bootcamp covering frontend and backend', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 49.99, 29.99, 'English', 3600, 1, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Advanced React Patterns', 'advanced-react', 'Master advanced React concepts', 'Take your React skills to the next level with hooks, context, and performance optimization', 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 79.99, 59.99, 'English', 1800, 1, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Node.js API Development', 'nodejs-api', 'Build RESTful APIs with Node.js', 'Learn backend development with Node.js, Express, and MongoDB', 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2400, 0, @admin_id, @cat_web, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'iOS Development with Swift', 'ios-development', 'Create beautiful iOS apps', 'Learn iOS development with Swift and SwiftUI from scratch', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 69.99, 49.99, 'English', 3000, 1, @admin_id, @cat_mobile, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'React Native Complete Guide', 'react-native', 'Build cross-platform mobile apps', 'Master React Native for iOS and Android development', 'INTERMEDIATE', 'PUBLISHED', 'ONE_TIME', 64.99, 44.99, 'English', 2700, 0, @admin_id, @cat_mobile, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Python for Data Science', 'python-data-science', 'Learn Python, Pandas, NumPy', 'Master Python for data analysis and visualization', 'BEGINNER', 'PUBLISHED', 'FREE', 0, NULL, 'English', 2100, 1, @admin_id, @cat_data, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Machine Learning A-Z', 'machine-learning', 'Complete machine learning course', 'Learn ML algorithms, build models, and deploy to production', 'ADVANCED', 'PUBLISHED', 'ONE_TIME', 89.99, 69.99, 'English', 4200, 1, @admin_id, @cat_data, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Digital Marketing Masterclass', 'digital-marketing', 'Master SEO and social media', 'Complete digital marketing course with real-world projects', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 54.99, 34.99, 'English', 2400, 0, @admin_id, @cat_business, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'Startup Fundamentals', 'startup-fundamentals', 'Launch and grow your startup', 'Learn how to build a successful startup from idea to scale', 'ALL_LEVELS', 'PUBLISHED', 'FREE', 0, NULL, 'English', 1800, 1, @admin_id, @cat_business, NOW(), NOW(), 0),
(UUID_TO_BIN(UUID()), 'UI/UX Design Complete Course', 'ui-ux-design', 'Master user interface design', 'Learn UI/UX design with Figma and build beautiful interfaces', 'BEGINNER', 'PUBLISHED', 'ONE_TIME', 59.99, 39.99, 'English', 2700, 1, @admin_id, @cat_design, NOW(), NOW(), 0);

-- Update course statistics
UPDATE courses SET 
  total_enrollments = FLOOR(RAND() * 5000) + 100,
  average_rating = ROUND(4.0 + (RAND() * 1.0), 1),
  total_ratings = FLOOR(RAND() * 1000) + 50
WHERE status = 'PUBLISHED' AND total_enrollments = 0;

SELECT CONCAT('Total courses: ', COUNT(*)) as result FROM courses;
