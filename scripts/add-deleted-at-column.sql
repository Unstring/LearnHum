-- Add deletedAt column to all tables that extend BaseEntity
-- This script adds soft delete timestamp support

-- Note: If using Hibernate with ddl-auto=update, this will be done automatically
-- This script is provided for manual migration or production environments

-- Add deletedAt column to courses table
ALTER TABLE courses 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to users table
ALTER TABLE users 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to organizations table
ALTER TABLE organizations 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to roles table
ALTER TABLE roles 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to enrollments table
ALTER TABLE enrollments 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to sections table
ALTER TABLE sections 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to lessons table
ALTER TABLE lessons 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to categories table
ALTER TABLE categories 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to organization_members table
ALTER TABLE organization_members 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to audit_logs table
ALTER TABLE audit_logs 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to lesson_progress table
ALTER TABLE lesson_progress 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Add deletedAt column to course_ratings table
ALTER TABLE course_ratings 
ADD COLUMN deleted_at DATETIME NULL AFTER updated_at;

-- Create indexes for better query performance on deleted_at
CREATE INDEX idx_courses_deleted_at ON courses(deleted_at);
CREATE INDEX idx_users_deleted_at ON users(deleted_at);
CREATE INDEX idx_organizations_deleted_at ON organizations(deleted_at);
CREATE INDEX idx_roles_deleted_at ON roles(deleted_at);
CREATE INDEX idx_enrollments_deleted_at ON enrollments(deleted_at);

-- Create composite indexes for deleted flag and deleted_at
CREATE INDEX idx_courses_deleted_deleted_at ON courses(deleted, deleted_at);
CREATE INDEX idx_users_deleted_deleted_at ON users(deleted, deleted_at);
CREATE INDEX idx_organizations_deleted_deleted_at ON organizations(deleted, deleted_at);

COMMIT;

-- Verification queries
SELECT 'Courses with deletedAt column' as verification, 
       COUNT(*) as total_courses,
       SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) as soft_deleted_count
FROM courses;

SELECT 'Users with deletedAt column' as verification,
       COUNT(*) as total_users,
       SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) as soft_deleted_count
FROM users;

SELECT 'Organizations with deletedAt column' as verification,
       COUNT(*) as total_organizations,
       SUM(CASE WHEN deleted_at IS NOT NULL THEN 1 ELSE 0 END) as soft_deleted_count
FROM organizations;
