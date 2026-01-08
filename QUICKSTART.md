# 🚀 Quick Start Guide

Get the SaaS Course Platform running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:

```bash
# Check Java version (need 17)
java -version

# Check Maven
mvn -version

# Check MySQL
mysql --version

# Check Node.js (need 18+)
node --version

# Check npm
npm --version
```

## Step 1: Database Setup (2 minutes)

```bash
# Start MySQL (if not running)
# macOS:
brew services start mysql

# Linux:
sudo systemctl start mysql

# Login to MySQL
mysql -u root -p

# Run the setup script
source scripts/setup-database.sql

# Or copy-paste this:
CREATE DATABASE IF NOT EXISTS course_platform CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER IF NOT EXISTS 'course_app'@'localhost' IDENTIFIED BY 'CourseApp2024Secure';
GRANT ALL PRIVILEGES ON course_platform.* TO 'course_app'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## Step 2: Start Backend (1 minute)

```bash
# Set Java home (macOS with Homebrew)
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Build (first time only)
mvn clean package -DskipTests

# Run
java -jar target/course-platform-1.0.0.jar
```

Wait for: `Started CoursePlatformApplication in X seconds`

Backend is now running on: **http://localhost:8080**

## Step 3: Start Frontend (2 minutes)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies (first time only)
npm install

# Start dev server
npm run dev
```

Frontend is now running on: **http://localhost:5173**

## Step 4: Login & Explore

1. Open browser: **http://localhost:5173**
2. Click "Login"
3. Use default admin credentials:
   - Email: `admin@example.com`
   - Password: `Admin@123!`

## 🎉 You're Done!

### What to Try Next:

#### As Admin:
1. Go to **Admin Panel** (top right menu)
2. View **Users Management**
3. Check **Roles & Permissions**
4. Browse **Audit Logs**

#### As User:
1. Browse **Courses** (public page)
2. View **Course Details**
3. **Enroll** in a course
4. Check **My Enrollments**
5. Manage **Organizations**

#### As Instructor:
1. Create a new **Organization**
2. Invite **Members**
3. Create a **Course**
4. Add **Sections** and **Lessons**
5. **Publish** the course

## 📚 API Documentation

Once backend is running, visit:
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API Docs**: http://localhost:8080/api-docs

## 🔧 Common Issues

### Backend Issues

**Port 8080 already in use:**
```bash
# Find and kill the process
lsof -i :8080
kill -9 <PID>
```

**Database connection failed:**
```bash
# Test MySQL connection
mysql -u course_app -p course_platform
# Password: CourseApp2024Secure

# If fails, recreate user
mysql -u root -p
DROP USER 'course_app'@'localhost';
CREATE USER 'course_app'@'localhost' IDENTIFIED BY 'CourseApp2024Secure';
GRANT ALL PRIVILEGES ON course_platform.* TO 'course_app'@'localhost';
FLUSH PRIVILEGES;
```

**Java version wrong:**
```bash
# macOS with Homebrew
brew install openjdk@17
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Linux
sudo apt install openjdk-17-jdk
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
```

### Frontend Issues

**Port 5173 already in use:**
```bash
# Kill the process
lsof -i :5173
kill -9 <PID>
```

**Build errors:**
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
npm install
```

**API connection failed:**
- Check backend is running on port 8080
- Verify `.env` file exists with `VITE_API_URL=http://localhost:8080/api/v1`
- Check browser console for CORS errors

## 🎯 Next Steps

1. **Read the docs**: Check [README.md](README.md) for full documentation
2. **Explore the API**: Use Swagger UI to test endpoints
3. **Customize**: Modify roles, permissions, and features
4. **Deploy**: Follow deployment guide in README

## 💡 Tips

- **Hot Reload**: Frontend auto-reloads on file changes
- **Backend Restart**: Required after Java code changes
- **Database Reset**: Run `setup-database.sql` again to reset
- **Clear Cache**: Use browser DevTools → Application → Clear storage

## 📞 Need Help?

- Check [README.md](README.md) for detailed documentation
- Review API docs at http://localhost:8080/swagger-ui.html
- Check browser console for frontend errors
- Check terminal logs for backend errors

---

**Happy Coding! 🚀**
