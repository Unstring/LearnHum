package com.example.config;

import com.example.entity.Documentation;
import com.example.repository.DocumentationRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

@Component
@Order(7)
@RequiredArgsConstructor
@Slf4j
public class DocumentationDataSeeder implements CommandLineRunner {
    
    private final DocumentationRepository documentationRepository;
    
    @Override
    public void run(String... args) {
        if (documentationRepository.count() == 0) {
            log.info("Seeding documentation data...");
            seedDocumentation();
            log.info("Documentation data seeded successfully");
        }
    }
    
    private void seedDocumentation() {
        createDocSection(
                "Getting Started",
                "getting-started",
                "## Prerequisites\n\n" +
                "- Java 17 or higher\n" +
                "- Node.js 18 or higher\n" +
                "- MySQL 8.0 or higher\n" +
                "- Maven 3.6 or higher\n\n" +
                "## Backend Setup\n\n" +
                "```bash\n" +
                "# Clone the repository\n" +
                "git clone <repository-url>\n\n" +
                "# Navigate to project directory\n" +
                "cd webapi\n\n" +
                "# Run in development mode\n" +
                "./scripts/dev-backend.sh\n\n" +
                "# Or build JAR\n" +
                "./scripts/build-jar.sh\n\n" +
                "# Run JAR\n" +
                "./scripts/run-jar.sh\n" +
                "```\n\n" +
                "## Frontend Setup\n\n" +
                "```bash\n" +
                "# Navigate to frontend directory\n" +
                "cd frontend\n\n" +
                "# Install dependencies\n" +
                "npm install\n\n" +
                "# Run development server\n" +
                "npm run dev\n\n" +
                "# Build for production\n" +
                "npm run build\n" +
                "```\n\n" +
                "## Environment Variables\n\n" +
                "```yaml\n" +
                "# Backend (.env or application.yml)\n" +
                "JWT_SECRET=your-secret-key\n" +
                "MAIL_USERNAME=your-email@gmail.com\n" +
                "MAIL_PASSWORD=your-app-password\n\n" +
                "# Database\n" +
                "spring.datasource.url=jdbc:mysql://localhost:3306/course_platform\n" +
                "spring.datasource.username=course_app\n" +
                "spring.datasource.password=CourseApp2024Secure\n" +
                "```",
                "RocketOutlined",
                1
        );
        
        createDocSection(
                "API Reference",
                "api-reference",
                "Our API is organized around REST. All requests should be made to:\n\n" +
                "```\n" +
                "http://localhost:8080/api/v1\n" +
                "```\n\n" +
                "## Interactive Documentation\n\n" +
                "For interactive API documentation with the ability to test endpoints, visit:\n\n" +
                "- **Swagger UI**: http://localhost:8080/swagger-ui.html\n" +
                "- **OpenAPI JSON**: http://localhost:8080/api-docs\n\n" +
                "## Response Format\n\n" +
                "All API responses follow this structure:\n\n" +
                "```json\n" +
                "{\n" +
                "  \"success\": true,\n" +
                "  \"message\": \"Success\",\n" +
                "  \"data\": { ... },\n" +
                "  \"timestamp\": \"2026-01-08T10:30:00\"\n" +
                "}\n" +
                "```\n\n" +
                "## Pagination\n\n" +
                "Paginated endpoints return:\n\n" +
                "```json\n" +
                "{\n" +
                "  \"data\": [...],\n" +
                "  \"meta\": {\n" +
                "    \"pagination\": {\n" +
                "      \"page\": 0,\n" +
                "      \"size\": 20,\n" +
                "      \"totalElements\": 100,\n" +
                "      \"totalPages\": 5,\n" +
                "      \"hasNext\": true,\n" +
                "      \"hasPrevious\": false\n" +
                "    }\n" +
                "  }\n" +
                "}\n" +
                "```",
                "ApiOutlined",
                2
        );
        
        createDocSection(
                "Authentication",
                "authentication",
                "The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:\n\n" +
                "```\n" +
                "Authorization: Bearer <your-jwt-token>\n" +
                "```\n\n" +
                "## Login\n\n" +
                "```bash\n" +
                "POST /api/v1/auth/login\n" +
                "Content-Type: application/json\n\n" +
                "{\n" +
                "  \"email\": \"user@example.com\",\n" +
                "  \"password\": \"password123\"\n" +
                "}\n" +
                "```\n\n" +
                "**Response:**\n\n" +
                "```json\n" +
                "{\n" +
                "  \"accessToken\": \"eyJhbGciOiJIUzI1NiIs...\",\n" +
                "  \"refreshToken\": \"eyJhbGciOiJIUzI1NiIs...\",\n" +
                "  \"tokenType\": \"Bearer\"\n" +
                "}\n" +
                "```\n\n" +
                "## Refresh Token\n\n" +
                "```bash\n" +
                "POST /api/v1/auth/refresh\n" +
                "Content-Type: application/json\n\n" +
                "{\n" +
                "  \"refreshToken\": \"eyJhbGciOiJIUzI1NiIs...\"\n" +
                "}\n" +
                "```\n\n" +
                "## Register\n\n" +
                "```bash\n" +
                "POST /api/v1/auth/register\n" +
                "Content-Type: application/json\n\n" +
                "{\n" +
                "  \"email\": \"user@example.com\",\n" +
                "  \"password\": \"password123\",\n" +
                "  \"firstName\": \"John\",\n" +
                "  \"lastName\": \"Doe\"\n" +
                "}\n" +
                "```",
                "SafetyOutlined",
                3
        );
        
        createDocSection(
                "Endpoints",
                "endpoints",
                "## Help Center\n\n" +
                "```\n" +
                "GET    /api/v1/help/categories\n" +
                "GET    /api/v1/help/articles\n" +
                "GET    /api/v1/help/articles/{slug}\n" +
                "GET    /api/v1/help/articles/featured\n" +
                "POST   /api/v1/help/articles/{slug}/view\n" +
                "POST   /api/v1/help/articles/{slug}/feedback\n" +
                "```\n\n" +
                "## Forum\n\n" +
                "```\n" +
                "GET    /api/v1/forum/categories\n" +
                "GET    /api/v1/forum/topics\n" +
                "GET    /api/v1/forum/topics/{slug}\n" +
                "POST   /api/v1/forum/topics (auth)\n" +
                "POST   /api/v1/forum/topics/{id}/replies (auth)\n" +
                "GET    /api/v1/forum/topics/search?q=query\n" +
                "```\n\n" +
                "## Blog\n\n" +
                "```\n" +
                "GET    /api/v1/blog/posts\n" +
                "GET    /api/v1/blog/posts/{slug}\n" +
                "GET    /api/v1/blog/posts/featured\n" +
                "GET    /api/v1/blog/posts/search?q=query\n" +
                "GET    /api/v1/blog/posts/tag/{tag}\n" +
                "GET    /api/v1/blog/tags\n" +
                "POST   /api/v1/blog/posts/{slug}/view\n" +
                "```\n\n" +
                "## Documentation\n\n" +
                "```\n" +
                "GET    /api/v1/docs\n" +
                "GET    /api/v1/docs/{sectionKey}\n" +
                "```\n\n" +
                "## System Status\n\n" +
                "```\n" +
                "GET    /api/v1/status\n" +
                "```\n\n" +
                "## Courses\n\n" +
                "```\n" +
                "GET    /api/v1/courses/list\n" +
                "GET    /api/v1/courses/fetch/{id}\n" +
                "GET    /api/v1/courses/search\n" +
                "POST   /api/v1/courses (auth)\n" +
                "PUT    /api/v1/courses/{id} (auth)\n" +
                "DELETE /api/v1/courses/{id} (auth)\n" +
                "```\n\n" +
                "## Enrollments\n\n" +
                "```\n" +
                "GET    /api/v1/enrollments/my-enrollments (auth)\n" +
                "POST   /api/v1/enrollments (auth)\n" +
                "GET    /api/v1/enrollments/{id}/progress (auth)\n" +
                "```",
                "CloudOutlined",
                4
        );
        
        createDocSection(
                "Database",
                "database",
                "## Setup\n\n" +
                "```sql\n" +
                "# Create database\n" +
                "CREATE DATABASE course_platform;\n\n" +
                "# Create user\n" +
                "CREATE USER 'course_app'@'localhost' IDENTIFIED BY 'CourseApp2024Secure';\n" +
                "GRANT ALL PRIVILEGES ON course_platform.* TO 'course_app'@'localhost';\n" +
                "FLUSH PRIVILEGES;\n" +
                "```\n\n" +
                "## Schema Management\n\n" +
                "The application uses Hibernate with `ddl-auto=update` to automatically manage the database schema. " +
                "Tables are created automatically when the application starts.\n\n" +
                "## Seeded Data\n\n" +
                "The following data is automatically seeded on first run:\n\n" +
                "- **Help Center**: 6 categories with 20+ articles\n" +
                "- **Forum**: 5 categories with 12+ topics\n" +
                "- **Blog**: 6 published blog posts\n" +
                "- **Documentation**: 6 documentation sections\n" +
                "- **Roles**: Default roles and permissions\n" +
                "- **System**: Configuration settings\n\n" +
                "## Backup\n\n" +
                "```bash\n" +
                "# Backup database\n" +
                "mysqldump -u course_app -p course_platform > backup.sql\n\n" +
                "# Restore database\n" +
                "mysql -u course_app -p course_platform < backup.sql\n" +
                "```\n\n" +
                "## Migrations\n\n" +
                "For production, consider using Flyway or Liquibase for versioned database migrations instead of `ddl-auto=update`.",
                "DatabaseOutlined",
                5
        );
        
        createDocSection(
                "Deployment",
                "deployment",
                "## Backend Deployment\n\n" +
                "```bash\n" +
                "# Build JAR\n" +
                "./scripts/build-jar.sh\n\n" +
                "# Run JAR\n" +
                "java -jar target/course-platform-1.0.0.jar\n\n" +
                "# Or use the script\n" +
                "./scripts/run-jar.sh\n" +
                "```\n\n" +
                "## Frontend Deployment\n\n" +
                "```bash\n" +
                "# Build for production\n" +
                "cd frontend\n" +
                "npm run build\n\n" +
                "# Output will be in frontend/dist\n" +
                "# Deploy to any static hosting service\n" +
                "```\n\n" +
                "## Environment Configuration\n\n" +
                "Update the following for production:\n\n" +
                "- JWT secret key (minimum 32 characters)\n" +
                "- Database credentials\n" +
                "- CORS allowed origins\n" +
                "- Email configuration\n" +
                "- API base URL in frontend\n\n" +
                "## Docker Deployment\n\n" +
                "```dockerfile\n" +
                "# Backend Dockerfile\n" +
                "FROM openjdk:17-jdk-slim\n" +
                "COPY target/*.jar app.jar\n" +
                "EXPOSE 8080\n" +
                "ENTRYPOINT [\"java\",\"-jar\",\"/app.jar\"]\n" +
                "```\n\n" +
                "```dockerfile\n" +
                "# Frontend Dockerfile\n" +
                "FROM node:18-alpine AS build\n" +
                "WORKDIR /app\n" +
                "COPY package*.json ./\n" +
                "RUN npm install\n" +
                "COPY . .\n" +
                "RUN npm run build\n\n" +
                "FROM nginx:alpine\n" +
                "COPY --from=build /app/dist /usr/share/nginx/html\n" +
                "EXPOSE 80\n" +
                "```\n\n" +
                "## Production Checklist\n\n" +
                "- [ ] Update all environment variables\n" +
                "- [ ] Enable HTTPS\n" +
                "- [ ] Configure firewall rules\n" +
                "- [ ] Set up database backups\n" +
                "- [ ] Configure logging\n" +
                "- [ ] Set up monitoring\n" +
                "- [ ] Enable rate limiting\n" +
                "- [ ] Review security settings",
                "ThunderboltOutlined",
                6
        );
    }
    
    private void createDocSection(String title, String sectionKey, String content, String icon, int displayOrder) {
        Documentation doc = new Documentation();
        doc.setTitle(title);
        doc.setSectionKey(sectionKey);
        doc.setContent(content);
        doc.setIcon(icon);
        doc.setDisplayOrder(displayOrder);
        doc.setIsPublished(true);
        documentationRepository.save(doc);
    }
}
