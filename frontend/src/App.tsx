import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider, theme as antTheme, App as AntApp } from 'antd';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useAuthStore } from './store/authStore';
import { useThemeStore } from './store/themeStore';
import { getThemeColors } from './theme/colors';
import './styles/z-index.css';
import PublicLayout from './components/layout/PublicLayout';
import PrivateLayout from './components/layout/PrivateLayout';
import AdminLayout from './components/layout/AdminLayout';
import HomePage from './pages/public/HomePage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import CareersPage from './pages/public/CareersPage';
import JobDetailPage from './pages/public/JobDetailPage';
import SecurityPage from './pages/public/SecurityPage';
import EnterprisePage from './pages/public/EnterprisePage';
import BlogPage from './pages/public/BlogPage';
import BlogDetailPage from './pages/public/BlogDetailPage';
import ForumPage from './pages/public/ForumPage';
import ForumTopicDetailPage from './pages/public/ForumTopicDetailPage';
import ForumCreateTopicPage from './pages/public/ForumCreateTopicPage';
import StatusPage from './pages/public/StatusPage';
import HelpPage from './pages/public/HelpPage';
import HelpArticleDetailPage from './pages/public/HelpArticleDetailPage';
import DocsPage from './pages/public/DocsPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';
import CoursesPage from './pages/public/CoursesPage';
import CourseDetailPage from './pages/public/CourseDetailPage';
import CourseLearnPage from './pages/student/CourseLearnPage';
import PlaceholderPage from './pages/public/PlaceholderPage';
import PricingPage from './pages/public/PricingPage';
import PressPage from './pages/public/PressPage';
import PressDetailPage from './pages/public/PressDetailPage';
import TermsPage from './pages/public/TermsPage';
import PrivacyPage from './pages/public/PrivacyPage';
import CookiesPage from './pages/public/CookiesPage';
import RefundsPage from './pages/public/RefundsPage';
import AccessibilityPage from './pages/public/AccessibilityPage';
import NotFoundPage from './pages/public/NotFoundPage';
import ServerErrorPage from './pages/public/ServerErrorPage';
import ComingSoonPage from './pages/public/ComingSoonPage';
import SitemapPage from './pages/public/SitemapPage';
import ApiReferencePage from './pages/public/ApiReferencePage';
import DashboardPage from './pages/private/DashboardPage';
import ProfilePage from './pages/private/ProfilePage';
import MyEnrollmentsPage from './pages/private/MyEnrollmentsPage';
import OrganizationsPage from './pages/private/OrganizationsPage';
import DashboardNotFoundPage from './pages/private/NotFoundPage';
import DashboardServerErrorPage from './pages/private/ServerErrorPage';
import DashboardComingSoonPage from './pages/private/ComingSoonPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import UsersManagement from './pages/admin/UsersManagement';
import RolesManagement from './pages/admin/RolesManagement';
import AuditLogsPage from './pages/admin/AuditLogsPage';
import PrivateRoute from './components/common/PrivateRoute';
import AdminRoute from './components/common/AdminRoute';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function App() {
  const { isAuthenticated } = useAuthStore();
  const { actualTheme } = useThemeStore();
  const themeColors = getThemeColors(actualTheme);

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider 
        theme={{ 
          token: { 
            colorPrimary: themeColors.primary,
            colorBgBase: themeColors.background,
            colorTextBase: themeColors.foreground,
            colorBorder: themeColors.border,
            borderRadius: 8,
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            zIndexBase: 1000,
            zIndexPopupBase: 1200,
          },
          algorithm: actualTheme === 'dark' ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        }}
      >
        <AntApp>
          <BrowserRouter>
            <Routes>
            {/* Public Routes */}
            <Route element={<PublicLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <LoginPage />} />
              <Route path="/register" element={isAuthenticated ? <Navigate to="/dashboard" /> : <RegisterPage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/courses/:slug" element={<CourseDetailPage />} />
              <Route path="/learn/:slug" element={<CourseLearnPage />} />
              
              {/* Placeholder routes for footer/header links */}
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/careers/:slug" element={<JobDetailPage />} />
              <Route path="/press" element={<PressPage />} />
              <Route path="/press/:slug" element={<PressDetailPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/forum" element={<ForumPage />} />
              <Route path="/forum/new" element={<ForumCreateTopicPage />} />
              <Route path="/forum/:slug" element={<ForumTopicDetailPage />} />
              <Route path="/security" element={<SecurityPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/help/:slug" element={<HelpArticleDetailPage />} />
              <Route path="/community" element={<ForumPage />} />
              <Route path="/docs" element={<DocsPage />} />
              <Route path="/status" element={<StatusPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/cookies" element={<CookiesPage />} />
              <Route path="/refunds" element={<RefundsPage />} />
              <Route path="/accessibility" element={<AccessibilityPage />} />
              <Route path="/sitemap" element={<SitemapPage />} />
              <Route path="/api" element={<ApiReferencePage />} />
              <Route path="/gdpr" element={<PlaceholderPage />} />
              <Route path="/teach" element={<PlaceholderPage />} />
              <Route path="/enterprise" element={<EnterprisePage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/forgot-password" element={<PlaceholderPage />} />
              
              {/* Error Pages */}
              <Route path="/500" element={<ServerErrorPage />} />
              <Route path="/coming-soon" element={<ComingSoonPage />} />
            </Route>

            {/* Private Routes */}
            <Route element={<PrivateRoute><PrivateLayout /></PrivateRoute>}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/my-enrollments" element={<MyEnrollmentsPage />} />
              <Route path="/organizations" element={<OrganizationsPage />} />
              
              {/* Dashboard Error Pages */}
              <Route path="/dashboard/404" element={<DashboardNotFoundPage />} />
              <Route path="/dashboard/500" element={<DashboardServerErrorPage />} />
              <Route path="/dashboard/coming-soon" element={<DashboardComingSoonPage />} />
              
              {/* Catch-all for dashboard routes */}
              <Route path="/dashboard/*" element={<DashboardNotFoundPage />} />
            </Route>

            {/* Admin Routes */}
            <Route element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<UsersManagement />} />
              <Route path="/admin/roles" element={<RolesManagement />} />
              <Route path="/admin/audit-logs" element={<AuditLogsPage />} />
            </Route>

            {/* Fallback - 404 */}
            <Route path="*" element={<PublicLayout />}>
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
        </AntApp>
      </ConfigProvider>
    </QueryClientProvider>
  );
}

export default App;
