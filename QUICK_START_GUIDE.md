# Quick Start Guide

## Starting the Application

### Backend (Required - Port 8080)
```bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
export PATH="$JAVA_HOME/bin:$PATH"
./mvnw spring-boot:run -DskipTests
```

### Frontend (Required - Port 5173)
```bash
npm run dev --prefix frontend
```

## Access Points

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:8080/api/v1
- **API Docs**: http://localhost:8080/swagger-ui.html

## Key Features

### Courses (38 total)
- Each course has 6 sections
- Each section has 4 lessons
- Total: 24 lessons per course
- First 2 lessons are free preview

### Course Pages
- **List**: http://localhost:5173/courses
- **Detail**: http://localhost:5173/courses/{slug}
- **Learning**: http://localhost:5173/learn/{slug} (requires enrollment)

### Blog Posts
- **List**: http://localhost:5173/blog
- **Detail**: http://localhost:5173/blog/{slug}

## Important Notes

⚠️ **MUST use Java 17** - Java 25 will not work
⚠️ **Use `./mvnw`** not `mvn` for consistent builds

## Quick Test

```bash
# Test backend
curl http://localhost:8080/api/v1/courses/list

# Test course with content
curl http://localhost:8080/api/v1/courses/fetch/slug/complete-web-development-bootcamp

# Test blog
curl http://localhost:8080/api/v1/blog/posts/power-of-community-online-learning
```

## Troubleshooting

### Backend won't start
```bash
# Check Java version (should be 17)
java -version

# If wrong version, set JAVA_HOME
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home
export PATH="$JAVA_HOME/bin:$PATH"
```

### Port already in use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Clean build
```bash
./mvnw clean compile -DskipTests
```

## Status Check

Both services should be running:
- ✅ Backend: http://localhost:8080/actuator/health
- ✅ Frontend: http://localhost:5173

## Data Seeded

- ✅ 38 courses with full details
- ✅ 228 sections (6 per course)
- ✅ 912 lessons (24 per course)
- ✅ 12 categories
- ✅ 10 instructors
- ✅ 6 blog posts
- ✅ Sample enrollments and reviews
