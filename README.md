# 🎓 SaaS Course Platform - Full Stack Application

A complete, production-ready SaaS course platform with multi-tenancy, RBAC, subscriptions, and comprehensive audit logging.

## 🌟 Overview

This is a full-stack enterprise application featuring:
- **Backend**: Spring Boot 3.2.1 + MySQL with JWT authentication
- **Frontend**: React 19 + TypeScript + Ant Design
- **Architecture**: RESTful API with multi-tenant organization support
- **Security**: JWT tokens, RBAC with 40+ permissions, audit logging
- **Storage**: Multi-layer caching (IndexedDB, LocalStorage, SessionStorage, Cookies)

## ✨ Key Features

### 🔐 Authentication & Authorization
- JWT-based authentication with access & refresh tokens
- Role-Based Access Control (RBAC) with 5 system roles
- Custom organization roles with granular permissions
- Multi-tenant organization support
- Secure password hashing with BCrypt

### 📚 Course Management
- Complete course CRUD with sections and lessons
- Course categories and tags
- Progress tracking for students
- One-time purchase or subscription-based access
- Course ratings and reviews
- Draft, Published, and Archived states

### 🏢 Multi-Tenancy
- Organization/tenant management
- Organization-specific roles and permissions
- Member invitation and management
- Owner, Manager, and Member roles per organization

### 💳 Subscription System
- Multiple subscription plans (Basic, Pro, Annual)
- Trial periods support
- Auto-renewal management
- Subscription-based course access
- One-time course purchases

### 📊 Audit Logging
- Two-tier audit system (System + Organization)
- 40+ tracked actions
- Async logging for performance
- Configurable retention periods (90/365 days)
- Automatic cleanup jobs
- IP address tracking

### 🎨 Beautiful UI
- Modern, responsive design with Ant Design
- Mobile-first approach
- Consistent design language
- Smooth animations and transitions

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (React)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │  Public  │  │ Private  │  │  Admin   │  │   Auth   │  │
│  │  Pages   │  │  Pages   │  │  Panel   │  │  System  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│         │              │              │              │      │
│         └──────────────┴──────────────┴──────────────┘      │
│                          │                                   │
│                    API Client (Axios)                        │
│              ┌───────────┴───────────┐                      │
│         IndexedDB              Zustand Store                 │
└─────────────────────────────────────────────────────────────┘
                          │
                    REST API (JSON)
                          │
┌─────────────────────────────────────────────────────────────┐
│                  Backend (Spring Boot)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │   Auth   │  │  Course  │  │   Org    │  │  Audit   │  │
│  │ Service  │  │ Service  │  │ Service  │  │ Service  │  │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘  │
│         │              │              │              │      │
│         └──────────────┴──────────────┴──────────────┘      │
│                          │                                   │
│                    JPA Repositories                          │
│                          │                                   │
│                    MySQL Database                            │
└─────────────────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- **Java 17** (OpenJDK)
- **Maven 3.8+**
- **MySQL 8.0+**
- **Node.js 18+** and npm

### 1. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the setup script
source scripts/setup-database.sql
```

This creates:
- Database: `course_platform`
- User: `course_app` / `CourseApp2024Secure`

### 2. Backend Setup

```bash
# Build the application
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
/opt/homebrew/bin/mvn clean package -DskipTests

# Run the application
java -jar target/course-platform-1.0.0.jar
```

Backend will start on `http://localhost:8080`

**API Documentation**: `http://localhost:8080/swagger-ui.html`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will start on `http://localhost:5173`

### 4. Login

**Default Admin Account**:
```
Email: admin@example.com
Password: Admin@123!
```

## 📁 Project Structure

```
.
├── src/main/java/com/example/
│   ├── config/              # Configuration classes
│   │   ├── SecurityConfig.java
│   │   ├── AsyncConfig.java
│   │   └── AuditLogCleanupJob.java
│   ├── controller/          # REST controllers
│   │   ├── AuthController.java
│   │   ├── CourseController.java
│   │   ├── OrganizationController.java
│   │   ├── RoleController.java
│   │   └── AuditController.java
│   ├── service/             # Business logic
│   ├── repository/          # JPA repositories
│   ├── entity/              # JPA entities
│   ├── dto/                 # Data Transfer Objects
│   ├── security/            # Security components
│   └── exception/           # Exception handling
├── src/main/resources/
│   └── application.yml      # Application configuration
├── frontend/
│   ├── src/
│   │   ├── api/            # API service layer
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── store/          # State management
│   │   ├── db/             # IndexedDB schema
│   │   └── types/          # TypeScript types
│   └── package.json
├── scripts/
│   ├── setup-database.sql  # Database initialization
│   └── test-api.sh         # API testing script
└── pom.xml                 # Maven configuration
```

## 🔑 System Roles

### System Roles (5)
1. **ADMIN** - Full system access
2. **INSTRUCTOR** - Create and manage courses
3. **MODERATOR** - Content moderation
4. **SUPPORT** - Customer support access
5. **USER** - Basic user access

### Organization Roles (Auto-created)
1. **ORG_ADMIN** - Organization administrator
2. **ORG_MANAGER** - Organization manager
3. **ORG_MEMBER** - Organization member

### Custom Roles
Organizations can create custom roles with specific permissions.

## 🛡️ Permissions (40+)

Organized by category:
- **User Management**: CREATE_USER, UPDATE_USER, DELETE_USER, VIEW_USER
- **Course Management**: CREATE_COURSE, UPDATE_COURSE, DELETE_COURSE, PUBLISH_COURSE
- **Organization**: CREATE_ORG, UPDATE_ORG, MANAGE_MEMBERS, INVITE_MEMBER
- **Role Management**: CREATE_ROLE, UPDATE_ROLE, DELETE_ROLE, ASSIGN_ROLE
- **Subscription**: MANAGE_SUBSCRIPTION, VIEW_BILLING, CANCEL_SUBSCRIPTION
- **Content**: MODERATE_CONTENT, DELETE_CONTENT, APPROVE_CONTENT
- **Analytics**: VIEW_ANALYTICS, EXPORT_DATA
- **System**: MANAGE_SETTINGS, VIEW_AUDIT_LOGS, MANAGE_PERMISSIONS

## 📊 API Endpoints

### Authentication
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/refresh` - Refresh token
- `POST /api/v1/auth/logout` - Logout

### Courses
- `GET /api/v1/courses/list` - List courses (public)
- `GET /api/v1/courses/fetch/{id}` - Get course details
- `POST /api/v1/courses/create` - Create course
- `PUT /api/v1/courses/update/{id}` - Update course
- `DELETE /api/v1/courses/delete/{id}` - Soft delete course

### Organizations
- `GET /api/v1/organizations/list` - List organizations
- `POST /api/v1/organizations/create` - Create organization
- `GET /api/v1/organizations/{id}/members/list` - List members
- `POST /api/v1/organizations/{id}/members/invite` - Invite member

### Roles & Permissions
- `GET /api/v1/roles/list` - List roles
- `POST /api/v1/roles/create` - Create custom role
- `GET /api/v1/roles/permissions` - List all permissions

### Audit Logs
- `GET /api/v1/audit/system/list` - System audit logs (admin)
- `GET /api/v1/audit/organization/{id}/list` - Organization logs

## 🗄️ Database Schema

### Core Tables
- `users` - User accounts
- `roles` - System and organization roles
- `permissions` - Granular permissions
- `organizations` - Tenant organizations
- `organization_members` - Organization membership
- `courses` - Course catalog
- `sections` - Course sections
- `lessons` - Course lessons
- `enrollments` - Student enrollments
- `progress` - Learning progress
- `subscription_plans` - Subscription tiers
- `subscriptions` - User subscriptions
- `system_audit_log` - System-level audit trail
- `organization_audit_log` - Organization audit trail

### Key Features
- Soft delete on all entities (`deleted` flag)
- Audit timestamps (`createdAt`, `updatedAt`)
- Optimized indexes for common queries
- Foreign key constraints with cascade rules

## 🔒 Security Features

### Backend
- JWT token authentication
- BCrypt password hashing (strength 12)
- CORS configuration
- Rate limiting (60 req/min per IP)
- SQL injection prevention (JPA)
- XSS protection
- CSRF tokens

### Frontend
- Secure token storage
- Auto token refresh
- Route guards
- Input validation
- XSS prevention (React)
- Secure cookies (httpOnly, secure, sameSite)

## ⚡ Performance Optimizations

### Backend
- Async audit logging
- Database connection pooling
- Query optimization with indexes
- Scheduled cleanup jobs
- Lazy loading for relationships

### Frontend
- IndexedDB caching (1-hour TTL)
- React Query caching
- Code splitting
- Lazy loading
- Memoization
- Tree shaking

## 📈 Monitoring & Logging

### Application Logs
- Spring Boot logging (INFO level)
- Request/response logging
- Error tracking

### Audit Logs
- System audit logs (365-day retention)
- Organization audit logs (90-day retention)
- Automatic cleanup via scheduled jobs

### Health Checks
- `GET /actuator/health` - Application health
- `GET /actuator/info` - Application info

## 🧪 Testing

### Backend
```bash
# Run all tests
mvn test

# Run specific test
mvn test -Dtest=AuthServiceTest
```

### Frontend
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend (Production)

```bash
# Build with production profile
mvn clean package -Pprod

# Run with production settings
java -jar target/course-platform-1.0.0.jar --spring.profiles.active=prod
```

### Frontend (Production)

```bash
cd frontend

# Build for production
npm run build

# Deploy dist/ folder to hosting provider
```

## 🔧 Configuration

### Backend (`application.yml`)

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/course_platform
    username: course_app
    password: CourseApp2024Secure
  
jwt:
  secret: your-secret-key-here
  expiration: 3600000  # 1 hour
  refresh-expiration: 604800000  # 7 days

audit:
  retention:
    system-days: 365
    organization-days: 90
```

### Frontend (`.env`)

```env
VITE_API_URL=http://localhost:8080/api/v1
```

## 📚 Documentation

- **API Docs**: http://localhost:8080/swagger-ui.html
- **Frontend README**: [frontend/README.md](frontend/README.md)
- **Database Schema**: [scripts/setup-database.sql](scripts/setup-database.sql)

## 🐛 Troubleshooting

### Backend won't start
- Check Java version: `java -version` (should be 17)
- Verify MySQL is running: `mysql -u course_app -p`
- Check port 8080 is available: `lsof -i :8080`

### Frontend build errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Check Node version: `node --version` (should be 18+)

### Database connection issues
- Verify credentials in `application.yml`
- Check MySQL is running: `systemctl status mysql`
- Test connection: `mysql -u course_app -p course_platform`

## 📄 License

MIT License

## 👥 Authors

Built with ❤️ for modern SaaS applications

---

**Tech Stack**: Spring Boot • React • TypeScript • MySQL • JWT • Ant Design • Dexie • Zustand
