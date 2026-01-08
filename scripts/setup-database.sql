-- MySQL Database Setup Script for SaaS Course Platform
-- Run this as root user: mysql -u root -p < scripts/setup-database.sql

-- Create database
CREATE DATABASE IF NOT EXISTS course_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create application user with strong password (change in production!)
CREATE USER IF NOT EXISTS 'course_app'@'localhost' IDENTIFIED BY 'CourseApp2024Secure';

-- Grant privileges
GRANT ALL PRIVILEGES ON course_platform.* TO 'course_app'@'localhost';
FLUSH PRIVILEGES;

-- Verify
SELECT 'Database and user created successfully!' AS status;
