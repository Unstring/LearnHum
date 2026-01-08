# Quick Reference Guide

## Application Status

✅ **Backend**: Running on http://localhost:8080
✅ **Frontend**: Running on http://localhost:5174
✅ **All TypeScript errors**: Fixed
✅ **Theme system**: Working perfectly
✅ **All pages**: Implemented or have placeholders

## What Was Fixed

### 1. Theme Colors
- All pages now use dynamic theme colors
- Light mode is light, dark mode is dark
- No more mixing of colors between themes
- Smooth transitions without flickering

### 2. Design Consistency
- All corners rounded to 8px (modern look)
- Consistent spacing and padding
- Proper use of theme colors throughout
- Accent colors (red, yellow, green, blue) for highlights

### 3. Missing Pages
- Created placeholder pages for all footer/header links
- All routes now work (no 404 errors)
- Placeholder shows "Coming Soon" message

### 4. Navigation
- Mega menus working correctly
- Theme toggle working (Light/Dark/System)
- Mobile responsive menu
- All dropdowns functional

## Theme Toggle

Located in the top-right corner of the header:
- **Sun icon**: Light mode
- **Moon icon**: Dark mode  
- **Desktop icon**: System mode (default)

Click the icon to open dropdown and select your preference.

## Pages Available

### Public Pages (Working)
- `/` - Home page with animations
- `/about` - About us page
- `/contact` - Contact form
- `/login` - Login page
- `/register` - Registration page
- `/courses` - Courses listing
- `/courses/:id` - Course details

### Placeholder Pages (Coming Soon)
- `/careers` - Careers
- `/press` - Press releases
- `/blog` - Blog
- `/security` - Security information
- `/help` - Help center
- `/docs` - Documentation
- `/api` - API reference
- `/community` - Community
- `/status` - System status
- `/terms` - Terms of Service
- `/privacy` - Privacy Policy
- `/cookies` - Cookie Policy
- `/refunds` - Refund Policy
- `/accessibility` - Accessibility
- `/sitemap` - Sitemap
- `/gdpr` - GDPR information
- `/teach` - Become an instructor
- `/enterprise` - Enterprise solutions
- `/pricing` - Pricing plans
- `/forgot-password` - Password reset

### Private Pages (Require Login)
- `/dashboard` - User dashboard
- `/profile` - User profile
- `/my-enrollments` - My courses
- `/organizations` - Organizations

### Admin Pages (Require Admin Role)
- `/admin` - Admin dashboard
- `/admin/users` - User management
- `/admin/roles` - Role management
- `/admin/audit-logs` - Audit logs

## Color Palette

### Light Mode
- Background: White (#FFFFFF)
- Foreground: Black (#000000)
- Muted: Light Gray (#F5F5F5)
- Border: Gray (#E5E5E5)

### Dark Mode
- Background: Black (#000000)
- Foreground: White (#FFFFFF)
- Muted: Dark Gray (#171717)
- Border: Dark Gray (#262626)

### Accent Colors (Both Modes)
- Red: #EF4444
- Yellow: #F59E0B
- Green: #10B981
- Blue: #3B82F6

## Development Commands

### Frontend
```bash
cd frontend
npm run dev          # Start dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Backend
```bash
./mvnw clean package                    # Build JAR
java -jar target/course-platform-1.0.0.jar  # Run application
```

## File Structure

```
frontend/src/
├── api/              # API client functions
├── components/       # React components
│   ├── auth/        # Auth components
│   ├── common/      # Common components
│   ├── courses/     # Course components
│   ├── dashboard/   # Dashboard components
│   └── layout/      # Layout components
├── db/              # Dexie (IndexedDB) setup
├── hooks/           # Custom React hooks
├── pages/           # Page components
│   ├── admin/      # Admin pages
│   ├── private/    # Private pages
│   └── public/     # Public pages
├── store/           # Zustand stores
├── theme/           # Theme configuration
├── types/           # TypeScript types
└── utils/           # Utility functions
```

## Key Features

### Authentication
- JWT-based authentication
- Access and refresh tokens
- Auto token refresh
- Persistent login (localStorage)

### Storage
- IndexedDB (Dexie) for large data
- LocalStorage for preferences
- SessionStorage for temporary data
- Cookies for tokens

### State Management
- Zustand for global state
- React Query for server state
- Context API for theme

### Animations
- Framer Motion for React animations
- GSAP for complex animations
- Lottie for vector animations
- Anime.js for additional effects

### UI Framework
- Ant Design components
- Custom theme integration
- Responsive design
- Dark mode support

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Known Issues

- ResizeObserver warnings in console (harmless, from Ant Design)
- Some placeholder pages need real content
- Course listing and detail pages need backend integration

## Next Steps

1. **Test the application**: Open http://localhost:5174 and test all features
2. **Switch themes**: Try light, dark, and system modes
3. **Navigate pages**: Click all links to verify they work
4. **Check responsiveness**: Resize browser window
5. **Test forms**: Try login, contact, and newsletter forms

## Support

If you encounter any issues:
1. Check browser console for errors
2. Verify both backend and frontend are running
3. Clear browser cache and localStorage
4. Restart dev servers

## Default Admin Credentials

- Email: `admin@example.com`
- Password: `Admin@123!`

Use these to test admin features.
