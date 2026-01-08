# Visual Guide - Layout & Theme System

## Theme System Overview

### Light Mode
```
Background: #FFFFFF (Pure White)
Foreground: #000000 (Pure Black)
Card: #FFFFFF (Pure White)
Muted: #F5F5F5 (Light Gray)
Border: #E5E5E5 (Light Gray)
Primary: #000000 (Black)
Primary Foreground: #FFFFFF (White)
```

### Dark Mode
```
Background: #000000 (Pure Black)
Foreground: #FFFFFF (Pure White)
Card: #0A0A0A (Very Dark Gray)
Muted: #171717 (Dark Gray)
Border: #262626 (Dark Gray)
Primary: #FFFFFF (White)
Primary Foreground: #000000 (Black)
```

### Accent Colors (Same in both modes)
```
Red: #EF4444
Yellow: #F59E0B
Green: #10B981
Blue: #3B82F6
```

## Header Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  LearnHub  Home  Courses▼  Resources▼  Company▼    [⛶] [☀] [≡] │
│  ← maxWidth: 1400px (or 100% when fullscreen) →                │
└─────────────────────────────────────────────────────────────────┘

Buttons:
- [⛶] = Fullscreen toggle (ExpandOutlined/CompressOutlined)
- [☀] = Theme switch (SunOutlined/MoonOutlined/DesktopOutlined)
- [≡] = Mobile menu (MenuOutlined)
```

## Mega Menus

### Courses Mega Menu
```
┌─────────────────────────┐
│ Browse All Courses      │
│ ─────────────────────── │
│ Categories              │
│ 🚀 Development          │
│ 🏆 Business             │
│ 🌐 Design               │
└─────────────────────────┘
```

### Resources Mega Menu
```
┌─────────────────────────┐
│ 📖 Documentation        │
│ 🔌 API Reference        │
│ 📝 Blog                 │
│ ─────────────────────── │
│ ℹ️  Help Center         │
│ 👥 Community            │
└─────────────────────────┘
```

### Company Mega Menu
```
┌─────────────────────────┐
│ ℹ️  About Us            │
│ 📞 Contact              │
│ 👥 Careers              │
│ 🔒 Security             │
│ ─────────────────────── │
│ 💰 Pricing              │
└─────────────────────────┘
```

## Footer Layout

```
┌─────────────────────────────────────────────────────────────────┐
│                    Newsletter Section                           │
│  Subscribe to Our Newsletter    [email input] [Subscribe]       │
│  ← maxWidth: 1400px (or 100% when fullscreen) →                │
├─────────────────────────────────────────────────────────────────┤
│  LearnHub          Company      Resources    Courses    Legal   │
│  [Social Icons]    About Us     Help Center  Browse     Terms   │
│  📧 Email          Careers      Docs         Instructor Privacy  │
│  📞 Phone          Press        API          Enterprise Cookies  │
│  📍 Location       Blog         Community    Pricing    Refunds  │
│                    Contact      Status       Free       Access   │
│  ← maxWidth: 1400px (or 100% when fullscreen) →                │
├─────────────────────────────────────────────────────────────────┤
│  © 2026 LearnHub. All rights reserved.  Sitemap Security GDPR  │
│  ← maxWidth: 1400px (or 100% when fullscreen) →                │
└─────────────────────────────────────────────────────────────────┘
```

## Page Layout Structure

### Standard Page Layout
```
┌─────────────────────────────────────────────────────────────────┐
│                           Header                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐ │
│  │                                                           │ │
│  │              Page Content (maxWidth: 1400px)             │ │
│  │                                                           │ │
│  │  - Hero Section                                          │ │
│  │  - Stats Section                                         │ │
│  │  - Features Section                                      │ │
│  │  - CTA Section                                           │ │
│  │                                                           │ │
│  └───────────────────────────────────────────────────────────┘ │
│                                                                 │
├─────────────────────────────────────────────────────────────────┤
│                           Footer                                │
└─────────────────────────────────────────────────────────────────┘
```

## Width Constraint System

### Constrained Mode (Default)
- maxWidth: 1400px
- Centered with auto margins
- Better for reading and focus
- Professional appearance on wide screens

### Fullscreen Mode
- maxWidth: 100%
- Full viewport width
- More space for content
- Better for dashboards and data-heavy pages

## Theme Toggle Options

```
┌─────────────────────┐
│ ☀️  Light           │  ← Forces light mode
│ 🌙 Dark             │  ← Forces dark mode
│ 🖥️  System          │  ← Follows OS preference
└─────────────────────┘
```

## Responsive Breakpoints

```
Mobile:    < 768px   - Single column, mobile menu
Tablet:    768-1024px - Two columns, some desktop features
Desktop:   > 1024px  - Full layout, all features
Wide:      > 1400px  - Constrained or fullscreen option
```

## Color Usage Guidelines

### Light Mode
- Page backgrounds: `themeColors.background` (#FFFFFF)
- Card backgrounds: `themeColors.card` (#FFFFFF)
- Section backgrounds: `themeColors.muted` (#F5F5F5)
- Text: `themeColors.foreground` (#000000)
- Secondary text: `themeColors.mutedForeground` (#737373)
- Borders: `themeColors.border` (#E5E5E5)

### Dark Mode
- Page backgrounds: `themeColors.background` (#000000)
- Card backgrounds: `themeColors.card` (#0A0A0A)
- Section backgrounds: `themeColors.muted` (#171717)
- Text: `themeColors.foreground` (#FFFFFF)
- Secondary text: `themeColors.mutedForeground` (#A3A3A3)
- Borders: `themeColors.border` (#262626)

## Animation Guidelines

### Page Load
- Fade in: 0.6s duration
- Slide in: 0.6s duration with stagger
- Scale in: 0.5s duration

### Hover Effects
- Transform: translateY(-8px)
- Duration: 0.3s
- Easing: ease-out

### Transitions
- Background: 0.3s ease
- Color: 0.3s ease
- Border: 0.3s ease
- Transform: 0.2s cubic-bezier

## Accessibility

- ✅ Proper color contrast ratios
- ✅ Semantic HTML elements
- ✅ ARIA labels where needed
- ✅ Keyboard navigation support
- ✅ Focus indicators
- ✅ Screen reader friendly

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Performance Optimizations

- ✅ useMemo for theme colors
- ✅ Lazy loading for routes
- ✅ Optimized animations (GPU accelerated)
- ✅ Minimal re-renders
- ✅ Efficient state management
