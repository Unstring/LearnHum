# Course Platform Frontend

A modern, responsive React + TypeScript + Vite application with Ant Design UI for a complete SaaS course platform.

## ✨ Features

- ✅ **Multi-layer Storage**: IndexedDB (Dexie), LocalStorage, SessionStorage, Cookies
- ✅ **Authentication**: JWT with auto-refresh, remember me functionality
- ✅ **Role-based Access**: Public, Private, and Admin routes with RBAC
- ✅ **Responsive Design**: Mobile-first, beautiful UI with Ant Design
- ✅ **State Management**: Zustand for global state
- ✅ **Data Fetching**: React Query with intelligent caching
- ✅ **Offline Support**: IndexedDB caching for courses and data
- ✅ **Multi-tenant**: Organization management with custom roles
- ✅ **Audit Logging**: Complete activity tracking
- ✅ **Subscription Management**: Plans, trials, and billing

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Backend API running on `http://localhost:8080`

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Default Admin Credentials

```
Email: admin@example.com
Password: Admin@123!
```

## 📦 Tech Stack

- **React 19** + **TypeScript**
- **Vite** - Lightning-fast build tool
- **Ant Design 5** - Enterprise UI components
- **React Router v7** - Client-side routing
- **Zustand** - Lightweight state management
- **React Query** - Server state management
- **Dexie** - IndexedDB wrapper for offline support
- **Axios** - HTTP client with interceptors
- **Day.js** - Date manipulation
- **js-cookie** - Cookie management

## 📁 Project Structure

```
src/
├── api/                    # API client and service layer
│   ├── client.ts          # Axios instance with auth interceptors
│   ├── auth.ts            # Authentication endpoints
│   ├── courses.ts         # Course management with caching
│   ├── users.ts           # User management
│   ├── organizations.ts   # Organization/tenant management
│   ├── roles.ts           # RBAC role management
│   ├── enrollments.ts     # Course enrollments
│   ├── subscriptions.ts   # Subscription plans
│   └── audit.ts           # Audit log viewing
├── components/
│   ├── layout/            # Layout components
│   │   ├── PublicLayout.tsx    # Public pages layout
│   │   ├── PrivateLayout.tsx   # Authenticated user layout
│   │   └── AdminLayout.tsx     # Admin panel layout
│   └── common/            # Reusable components
│       ├── PrivateRoute.tsx    # Auth guard
│       └── AdminRoute.tsx      # Admin role guard
├── pages/
│   ├── public/            # Public pages (no auth required)
│   │   ├── HomePage.tsx          # Landing page
│   │   ├── LoginPage.tsx         # Login form
│   │   ├── RegisterPage.tsx      # Registration form
│   │   ├── CoursesPage.tsx       # Course catalog
│   │   └── CourseDetailPage.tsx  # Course details
│   ├── private/           # Protected pages (auth required)
│   │   ├── DashboardPage.tsx        # User dashboard
│   │   ├── ProfilePage.tsx          # User profile
│   │   ├── MyEnrollmentsPage.tsx    # Student enrollments
│   │   └── OrganizationsPage.tsx    # Organization management
│   └── admin/             # Admin pages (ADMIN role required)
│       ├── AdminDashboard.tsx    # Admin overview
│       ├── UsersManagement.tsx   # User CRUD
│       ├── RolesManagement.tsx   # Role & permission management
│       └── AuditLogsPage.tsx     # System audit logs
├── store/                 # Zustand state stores
│   └── authStore.ts      # Authentication state
├── db/                    # IndexedDB schema
│   └── index.ts          # Dexie database definition
├── types/                 # TypeScript type definitions
│   └── index.ts          # All API and domain types
├── utils/                 # Utility functions
│   └── storage.ts        # Multi-layer storage utilities
├── App.tsx               # Root component with routing
├── main.tsx              # Application entry point
└── index.css             # Global styles

```

## 🗄️ Storage Strategy

### IndexedDB (Dexie)
- **Purpose**: Offline-first data caching
- **Stores**: courses, users, organizations, enrollments
- **Cache Duration**: 1 hour (configurable)
- **Auto-cleanup**: Expired entries removed automatically

### LocalStorage
- User preferences (theme, language)
- "Remember me" authentication tokens
- Last login timestamp
- Long-term user settings

### SessionStorage
- Temporary session data
- Short-term tokens (when "remember me" is unchecked)
- Current page state

### Cookies
- Access token (secure, httpOnly, sameSite=strict)
- CSRF protection tokens
- Session management

## 🔐 Authentication Flow

1. **Login** → User credentials sent to `/api/v1/auth/login`
2. **Token Storage** → Access & refresh tokens stored based on "remember me"
3. **Auto-Refresh** → 401 responses trigger automatic token refresh
4. **Logout** → All storage cleared, redirect to login

## 🛣️ Routes

### Public Routes (No Authentication)
- `/` - Landing page
- `/login` - Login page
- `/register` - Registration page
- `/courses` - Course catalog
- `/courses/:id` - Course details

### Private Routes (Authentication Required)
- `/dashboard` - User dashboard
- `/profile` - User profile
- `/my-enrollments` - Student enrollments
- `/organizations` - Organization management

### Admin Routes (ADMIN Role Required)
- `/admin` - Admin dashboard
- `/admin/users` - User management
- `/admin/roles` - Role & permission management
- `/admin/audit-logs` - System audit logs

## 🎨 UI Components

All pages use Ant Design components for consistency:
- **Cards** - Content containers
- **Tables** - Data display with pagination
- **Forms** - Input validation
- **Modals** - Dialogs and confirmations
- **Notifications** - Success/error messages
- **Layouts** - Responsive grid system

## 📱 Responsive Design

- **Mobile**: < 768px (stacked layout, collapsible menus)
- **Tablet**: 768px - 1024px (2-column layout)
- **Desktop**: > 1024px (full multi-column layout)

## 🔧 Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

## 📜 Available Scripts

```bash
# Development server with hot reload
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🚀 Deployment

```bash
# Build for production
npm run build

# Output will be in the dist/ directory
# Deploy dist/ to your hosting provider (Vercel, Netlify, etc.)
```

## 🔒 Security Features

- **XSS Protection**: React's built-in escaping
- **CSRF Tokens**: Included in all state-changing requests
- **Secure Cookies**: httpOnly, secure, sameSite flags
- **Token Rotation**: Automatic refresh token rotation
- **Role-based Access**: Fine-grained permission system
- **Audit Logging**: All actions tracked

## ⚡ Performance Optimizations

- **Code Splitting**: Dynamic imports for routes
- **Lazy Loading**: Components loaded on demand
- **IndexedDB Caching**: Reduce API calls
- **React Query**: Intelligent data caching
- **Memoization**: Prevent unnecessary re-renders
- **Tree Shaking**: Remove unused code

## 🧪 Testing

```bash
# Run tests (when configured)
npm test
```

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure backend is running on `http://localhost:8080`
- Check CORS configuration in backend
- Verify `.env` file has correct `VITE_API_URL`

### Build Errors
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `rm -rf dist .vite`
- Check Node.js version: `node --version` (should be 18+)

### Authentication Issues
- Clear browser storage: DevTools → Application → Clear storage
- Check token expiration in Network tab
- Verify backend JWT configuration

## 📚 API Integration

All API calls use the centralized `apiClient` with:
- Automatic JWT token injection
- Token refresh on 401 responses
- Error handling and user notifications
- Request/response logging (dev mode)

## 🌐 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 License

MIT

---

**Built with ❤️ using React, TypeScript, and Ant Design**
