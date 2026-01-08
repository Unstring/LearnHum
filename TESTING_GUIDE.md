# Testing Guide - Layout & Theme System

## Quick Start

The application is currently running:
- **Backend**: http://localhost:8080
- **Frontend**: http://localhost:5173

## Testing Checklist

### 1. Theme Consistency Tests

#### Light Mode
1. Open http://localhost:5173
2. Click theme toggle button (☀️ icon)
3. Select "Light" from dropdown
4. **Verify**:
   - [ ] Header background is white
   - [ ] Footer background is white
   - [ ] All page sections are white or light gray
   - [ ] Text is black or dark gray
   - [ ] No dark sections appear
   - [ ] Cards have light backgrounds
   - [ ] Borders are light gray

#### Dark Mode
1. Click theme toggle button (🌙 icon)
2. Select "Dark" from dropdown
3. **Verify**:
   - [ ] Header background is black/dark gray
   - [ ] Footer background is black/dark gray
   - [ ] All page sections are black or dark gray
   - [ ] Text is white or light gray
   - [ ] No light sections appear
   - [ ] Cards have dark backgrounds
   - [ ] Borders are dark gray

#### System Mode
1. Click theme toggle button (🖥️ icon)
2. Select "System" from dropdown
3. **Verify**:
   - [ ] Theme matches your OS preference
   - [ ] Changes when OS theme changes
   - [ ] Persists across page refreshes

### 2. Width Constraint Tests

#### Constrained Mode (Default)
1. Open http://localhost:5173 on a wide screen (>1400px)
2. **Verify**:
   - [ ] Header content is centered with max 1400px width
   - [ ] Footer content is centered with max 1400px width
   - [ ] Page content is centered with max 1400px width
   - [ ] White space appears on both sides
   - [ ] Content is easy to read

#### Fullscreen Mode
1. Click the fullscreen toggle button (⛶ icon) next to theme switch
2. **Verify**:
   - [ ] Header content expands to full width
   - [ ] Footer content expands to full width
   - [ ] Page content expands to full width
   - [ ] No white space on sides
   - [ ] Button icon changes to compress icon (⛶)

3. Click again to return to constrained mode
4. **Verify**:
   - [ ] Content returns to 1400px max width
   - [ ] Button icon changes back to expand icon

### 3. Mega Menu Tests

#### Courses Mega Menu
1. Click "Courses" in header
2. **Verify**:
   - [ ] Dropdown opens with categories
   - [ ] "Browse All Courses" option visible
   - [ ] Development, Business, Design categories visible
   - [ ] Icons display correctly
   - [ ] Clicking items navigates correctly

#### Resources Mega Menu
1. Click "Resources" in header
2. **Verify**:
   - [ ] Dropdown opens with resources
   - [ ] Documentation, API, Blog visible
   - [ ] Help Center, Community visible
   - [ ] Divider between sections
   - [ ] Icons display correctly

#### Company Mega Menu
1. Click "Company" in header
2. **Verify**:
   - [ ] Dropdown opens with company info
   - [ ] About, Contact, Careers, Security visible
   - [ ] Pricing visible after divider
   - [ ] Icons display correctly

### 4. Responsive Design Tests

#### Desktop (>1024px)
1. Open in desktop browser
2. **Verify**:
   - [ ] All navigation items visible
   - [ ] Mega menus work correctly
   - [ ] Fullscreen toggle visible
   - [ ] Theme toggle visible
   - [ ] Mobile menu button hidden
   - [ ] Footer shows all columns

#### Tablet (768-1024px)
1. Resize browser to tablet width
2. **Verify**:
   - [ ] Layout adjusts properly
   - [ ] Navigation still accessible
   - [ ] Footer columns stack appropriately
   - [ ] Content remains readable

#### Mobile (<768px)
1. Resize browser to mobile width
2. **Verify**:
   - [ ] Desktop menu items hidden
   - [ ] Mobile menu button (≡) visible
   - [ ] Clicking opens drawer menu
   - [ ] All navigation items in drawer
   - [ ] Footer stacks vertically
   - [ ] Content fits screen width

### 5. Page-Specific Tests

#### Home Page
1. Navigate to http://localhost:5173
2. **Verify**:
   - [ ] Hero section displays correctly
   - [ ] Animated background elements visible
   - [ ] Stats section shows numbers
   - [ ] Features section displays 4 cards
   - [ ] CTA section at bottom
   - [ ] All animations work smoothly
   - [ ] Theme colors consistent throughout

#### About Page
1. Navigate to http://localhost:5173/about
2. **Verify**:
   - [ ] Hero section with mission statement
   - [ ] Stats cards display correctly
   - [ ] Mission section with image
   - [ ] Values section with 4 cards
   - [ ] Theme colors consistent

#### Contact Page
1. Navigate to http://localhost:5173/contact
2. **Verify**:
   - [ ] Hero section displays
   - [ ] Contact info cards show email, phone, address
   - [ ] Contact form works
   - [ ] Form validation works
   - [ ] Submit button shows loading state
   - [ ] Success message appears

#### Courses Page
1. Navigate to http://localhost:5173/courses
2. **Verify**:
   - [ ] Course grid displays
   - [ ] Search bar works
   - [ ] Filter options work
   - [ ] Pagination works
   - [ ] Course cards display correctly
   - [ ] Hover effects work

#### Pricing Page
1. Navigate to http://localhost:5173/pricing
2. **Verify**:
   - [ ] Three pricing plans display
   - [ ] Featured plan highlighted
   - [ ] Prices show correctly
   - [ ] Features list displays
   - [ ] "Get Started" buttons work
   - [ ] Redirects to login if not authenticated

#### Login Page
1. Navigate to http://localhost:5173/login
2. **Verify**:
   - [ ] Centered card layout
   - [ ] Animated background elements
   - [ ] Form fields work
   - [ ] Validation works
   - [ ] "Create Account" button navigates to register
   - [ ] Theme colors consistent

#### Register Page
1. Navigate to http://localhost:5173/register
2. **Verify**:
   - [ ] Centered card layout
   - [ ] Animated background elements
   - [ ] All form fields work
   - [ ] Password confirmation validation
   - [ ] "Sign In Instead" button navigates to login
   - [ ] Theme colors consistent

### 6. Footer Tests

#### Newsletter Section
1. Scroll to footer
2. **Verify**:
   - [ ] Newsletter section visible
   - [ ] Email input works
   - [ ] Subscribe button works
   - [ ] Success message appears
   - [ ] Theme colors correct

#### Social Links
1. Check social media icons
2. **Verify**:
   - [ ] 6 social icons visible (Facebook, Twitter, LinkedIn, Instagram, YouTube, GitHub)
   - [ ] Icons have hover effects
   - [ ] Icons scale on hover
   - [ ] Theme colors correct

#### Footer Links
1. Check all footer link sections
2. **Verify**:
   - [ ] Company section (5 links)
   - [ ] Resources section (5 links)
   - [ ] Courses section (5 links)
   - [ ] Legal section (5 links)
   - [ ] All links have hover effects
   - [ ] Links navigate correctly

#### Contact Info
1. Check contact information
2. **Verify**:
   - [ ] Email address visible
   - [ ] Phone number visible
   - [ ] Location visible
   - [ ] Icons display correctly

#### Bottom Bar
1. Check footer bottom bar
2. **Verify**:
   - [ ] Copyright year is 2026
   - [ ] Sitemap, Security, GDPR links visible
   - [ ] Links work correctly

### 7. Authentication Tests

#### Login Flow
1. Navigate to login page
2. Enter credentials: admin@example.com / Admin@123!
3. Click "Sign In"
4. **Verify**:
   - [ ] Loading state shows
   - [ ] Redirects to dashboard
   - [ ] User name appears in header
   - [ ] "Dashboard" button visible
   - [ ] Login/Register buttons hidden

#### Dashboard Access
1. After login, navigate to dashboard
2. **Verify**:
   - [ ] Dashboard displays correctly
   - [ ] Stats cards show data
   - [ ] Quick actions visible
   - [ ] Progress cards display
   - [ ] Recent activity shows
   - [ ] Theme colors consistent

### 8. Performance Tests

#### Page Load Speed
1. Open DevTools Network tab
2. Refresh page
3. **Verify**:
   - [ ] Initial load < 2 seconds
   - [ ] No console errors
   - [ ] No 404 errors
   - [ ] All assets load correctly

#### Animation Performance
1. Open DevTools Performance tab
2. Record while scrolling and interacting
3. **Verify**:
   - [ ] 60 FPS maintained
   - [ ] No jank or stuttering
   - [ ] Smooth transitions
   - [ ] GPU acceleration working

#### Memory Usage
1. Open DevTools Memory tab
2. Use application for 5 minutes
3. **Verify**:
   - [ ] No memory leaks
   - [ ] Memory usage stable
   - [ ] No excessive re-renders

### 9. Accessibility Tests

#### Keyboard Navigation
1. Use Tab key to navigate
2. **Verify**:
   - [ ] All interactive elements focusable
   - [ ] Focus indicators visible
   - [ ] Tab order logical
   - [ ] Enter key activates buttons
   - [ ] Escape closes dropdowns

#### Screen Reader
1. Enable screen reader (VoiceOver on Mac, NVDA on Windows)
2. **Verify**:
   - [ ] All content readable
   - [ ] Buttons have labels
   - [ ] Links have descriptions
   - [ ] Form fields have labels
   - [ ] Navigation landmarks present

#### Color Contrast
1. Use browser DevTools Accessibility panel
2. **Verify**:
   - [ ] Text contrast ratio > 4.5:1
   - [ ] Large text contrast > 3:1
   - [ ] Interactive elements have sufficient contrast
   - [ ] Focus indicators visible

### 10. Browser Compatibility Tests

Test in multiple browsers:
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile Safari (iOS)
- [ ] Chrome Mobile (Android)

## Common Issues & Solutions

### Issue: Theme flickering on page load
**Solution**: Theme is initialized in themeStore.ts on app load

### Issue: Width constraint not working
**Solution**: Check that isFullWidth prop is passed to Footer

### Issue: Mega menus not opening
**Solution**: Verify trigger={['click']} is set on Dropdown components

### Issue: Dark mode not applying
**Solution**: Check that .dark class is added to document.documentElement

### Issue: Animations not smooth
**Solution**: Ensure GPU acceleration is enabled in browser settings

## Automated Testing (Future)

Consider adding:
- Unit tests with Jest/Vitest
- Component tests with React Testing Library
- E2E tests with Playwright/Cypress
- Visual regression tests with Percy/Chromatic
- Accessibility tests with axe-core

## Reporting Issues

If you find any issues:
1. Note the browser and version
2. Note the screen size
3. Note the theme mode (light/dark/system)
4. Take a screenshot
5. Check browser console for errors
6. Note steps to reproduce

## Success Criteria

All tests should pass with:
- ✅ No console errors
- ✅ No visual glitches
- ✅ Smooth animations
- ✅ Consistent theming
- ✅ Proper responsive behavior
- ✅ Accessible to all users
- ✅ Fast performance
