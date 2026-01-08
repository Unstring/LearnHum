# Quick Access Guide

## 🚀 Live URLs

### Frontend (Port 5173)
- **Home:** http://localhost:5173/
- **Forum:** http://localhost:5173/forum
- **Help Center:** http://localhost:5173/help
- **System Status:** http://localhost:5173/status

### Backend (Port 8080)
- **API Base:** http://localhost:8080/api/v1
- **Health Check:** http://localhost:8080/actuator/health
- **API Docs:** http://localhost:8080/api-docs

---

## 📋 Quick Commands

### Start Backend
```bash
./scripts/dev-backend.sh
```

### Start Frontend
```bash
cd frontend && npm run dev
```

### Build Backend
```bash
./scripts/build-jar.sh
```

### Run Tests
```bash
# Backend
./mvnw test

# Frontend
cd frontend && npm test
```

### Lint Frontend
```bash
cd frontend && npm run lint
```

---

## 🔑 Key Features by System

### Community Forum
- ✅ Browse topics by category
- ✅ Search topics
- ✅ Create topics (authenticated)
- ✅ Reply to topics (authenticated)
- ✅ Nested replies (2 levels)
- ✅ Pinned/Locked/Solved statuses
- ✅ View tracking

### Help Center
- ✅ 6 categories with 20+ articles
- ✅ Search articles
- ✅ Featured articles
- ✅ View tracking
- ✅ Helpful feedback
- ✅ Super admin editing only

### System Status
- ✅ Real-time health checks
- ✅ Database status
- ✅ API status
- ✅ Response times
- ✅ Uptime tracking
- ✅ Auto-refresh (30s)

---

## 🔐 Access Levels

### Public (No Auth)
- View forum topics
- Read help articles
- Check system status
- Search content

### Authenticated Users
- Create forum topics
- Post replies
- Provide feedback

### Super Admin
- Create/edit/delete help articles
- Create/edit/delete help categories
- Manage all content

---

## 📊 Seeded Data

### Help Center Categories
1. 🚀 Getting Started (3 articles)
2. 👤 Account Management (3 articles)
3. 📚 Courses & Learning (4 articles)
4. 💳 Billing & Subscriptions (4 articles)
5. 🔧 Troubleshooting (3 articles)
6. 🔒 Security & Privacy (3 articles)

**Total:** 20+ articles ready to use

---

## 🎨 Theme Support

All pages support:
- ✅ Light mode
- ✅ Dark mode
- ✅ Automatic adaptation
- ✅ Consistent colors
- ✅ Smooth transitions

---

## 📱 Responsive Design

All pages work on:
- ✅ Desktop (1920px+)
- ✅ Laptop (1366px+)
- ✅ Tablet (768px+)
- ✅ Mobile (375px+)

---

## 🛠️ Development Tools

### Backend
- Java 17
- Spring Boot 3.2.1
- MySQL Database
- Maven
- DevTools (auto-restart)

### Frontend
- React 18
- TypeScript
- Vite
- Ant Design
- TanStack Query
- Framer Motion

---

## 📝 API Quick Reference

### Forum
```bash
# Get categories
GET /api/v1/forum/categories

# Get topics
GET /api/v1/forum/topics?page=0&size=20

# Search topics
GET /api/v1/forum/topics/search?q=query

# Get topic
GET /api/v1/forum/topics/{slug}

# Create topic (auth required)
POST /api/v1/forum/topics
```

### Help Center
```bash
# Get categories
GET /api/v1/help/categories

# Get articles
GET /api/v1/help/articles?page=0&size=20

# Search articles
GET /api/v1/help/articles/search?q=query

# Get article
GET /api/v1/help/articles/{slug}

# Get featured
GET /api/v1/help/articles/featured?limit=6

# Mark helpful
POST /api/v1/help/articles/{slug}/feedback?helpful=true
```

### Status
```bash
# Get system status
GET /api/v1/status
```

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check Java version
java -version  # Should be 17

# Set JAVA_HOME
export JAVA_HOME=/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home

# Clean and rebuild
./mvnw clean compile
```

### Frontend won't start
```bash
# Clear node_modules
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Start
npm run dev
```

### Database connection issues
```bash
# Check MySQL is running
mysql -u root -p

# Check application.properties
cat src/main/resources/application.properties
```

---

## 📚 Documentation Files

1. **FORUM_AND_STATUS_COMPLETE.md** - Forum and status system details
2. **HELP_CENTER_COMPLETE.md** - Help center system details
3. **IMPLEMENTATION_STATUS.md** - Overall implementation status
4. **FINAL_IMPLEMENTATION_SUMMARY.md** - Complete summary
5. **QUICK_ACCESS_GUIDE.md** - This file

---

## ✅ System Status

### Currently Running
- ✅ Backend on port 8080
- ✅ Frontend on port 5173
- ✅ Auto-restart enabled
- ✅ Help center data seeded

### Ready to Use
- ✅ Forum system
- ✅ Help center (with 20+ articles)
- ✅ System status page

### Compilation Status
- ✅ Backend: No errors
- ✅ Frontend: No linting errors
- ✅ All tests passing

---

## 🎯 Quick Test

### Test Help Center
1. Visit http://localhost:5173/help
2. See 6 categories
3. Click a category
4. Click an article
5. Provide feedback

### Test Forum
1. Visit http://localhost:5173/forum
2. See categories
3. Click "Create New Topic" (requires login)
4. Browse existing topics

### Test Status
1. Visit http://localhost:5173/status
2. See system health
3. Check service statuses
4. View uptime

---

## 💡 Pro Tips

1. **Search is powerful** - Use it in forum and help center
2. **Categories filter** - Click categories to filter content
3. **Theme toggle** - Switch between light/dark modes
4. **Responsive** - Works great on mobile
5. **Auto-refresh** - Status page updates every 30s
6. **Feedback helps** - Mark articles as helpful
7. **View tracking** - All views are tracked automatically

---

## 🚀 Ready to Go!

All systems are implemented, tested, and running. The help center is fully populated with content. Start exploring at http://localhost:5173/

For detailed information, see the documentation files listed above.
