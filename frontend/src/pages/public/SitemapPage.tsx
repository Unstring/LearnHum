import { Typography, Card, Row, Col, Divider } from 'antd';
import { Link } from 'react-router-dom';
import { 
  HomeOutlined, InfoCircleOutlined,
  DashboardOutlined, SafetyOutlined, FileTextOutlined,
  ReadOutlined, ToolOutlined, GlobalOutlined, LockOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors } from '../../theme/colors';
import { useMemo } from 'react';

const { Title, Text } = Typography;

interface SitemapSection {
  title: string;
  icon: React.ReactNode;
  links: Array<{
    path: string;
    label: string;
    description?: string;
  }>;
}

export default function SitemapPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const sitemapSections: SitemapSection[] = [
    {
      title: 'Main Pages',
      icon: <HomeOutlined />,
      links: [
        { path: '/', label: 'Home', description: 'Welcome to LearnHub' },
        { path: '/courses', label: 'Browse Courses', description: 'Explore all available courses' },
        { path: '/pricing', label: 'Pricing', description: 'View our pricing plans' },
        { path: '/about', label: 'About Us', description: 'Learn about our mission' },
        { path: '/contact', label: 'Contact', description: 'Get in touch with us' },
      ],
    },
    {
      title: 'Authentication',
      icon: <LockOutlined />,
      links: [
        { path: '/login', label: 'Login', description: 'Sign in to your account' },
        { path: '/register', label: 'Register', description: 'Create a new account' },
        { path: '/forgot-password', label: 'Forgot Password', description: 'Reset your password' },
      ],
    },
    {
      title: 'User Dashboard',
      icon: <DashboardOutlined />,
      links: [
        { path: '/dashboard', label: 'Dashboard', description: 'Your personal dashboard' },
        { path: '/profile', label: 'Profile', description: 'Manage your profile' },
        { path: '/my-enrollments', label: 'My Enrollments', description: 'View your enrolled courses' },
        { path: '/organizations', label: 'Organizations', description: 'Manage your organizations' },
      ],
    },
    {
      title: 'Resources',
      icon: <ReadOutlined />,
      links: [
        { path: '/docs', label: 'Documentation', description: 'Technical documentation' },
        { path: '/api', label: 'API Reference', description: 'API documentation' },
        { path: '/blog', label: 'Blog', description: 'Latest news and tutorials' },
        { path: '/help', label: 'Help Center', description: 'Get help and support' },
        { path: '/community', label: 'Community', description: 'Join our community' },
        { path: '/status', label: 'System Status', description: 'Check system status' },
      ],
    },
    {
      title: 'Company',
      icon: <InfoCircleOutlined />,
      links: [
        { path: '/careers', label: 'Careers', description: 'Join our team' },
        { path: '/press', label: 'Press', description: 'Press releases and media' },
        { path: '/enterprise', label: 'Enterprise', description: 'Enterprise solutions' },
        { path: '/teach', label: 'Become an Instructor', description: 'Teach on LearnHub' },
      ],
    },
    {
      title: 'Legal',
      icon: <FileTextOutlined />,
      links: [
        { path: '/terms', label: 'Terms of Service', description: 'Terms and conditions' },
        { path: '/privacy', label: 'Privacy Policy', description: 'How we handle your data' },
        { path: '/cookies', label: 'Cookie Policy', description: 'Cookie usage policy' },
        { path: '/refunds', label: 'Refund Policy', description: 'Refund terms' },
        { path: '/accessibility', label: 'Accessibility', description: 'Accessibility statement' },
        { path: '/gdpr', label: 'GDPR', description: 'GDPR compliance' },
        { path: '/security', label: 'Security', description: 'Security practices' },
      ],
    },
    {
      title: 'Admin',
      icon: <SafetyOutlined />,
      links: [
        { path: '/admin', label: 'Admin Dashboard', description: 'Admin control panel' },
        { path: '/admin/users', label: 'User Management', description: 'Manage users' },
        { path: '/admin/roles', label: 'Roles & Permissions', description: 'Manage roles' },
        { path: '/admin/audit-logs', label: 'Audit Logs', description: 'View system logs' },
      ],
    },
    {
      title: 'Special Pages',
      icon: <ToolOutlined />,
      links: [
        { path: '/coming-soon', label: 'Coming Soon', description: 'Features in development' },
        { path: '/500', label: '500 Error', description: 'Server error page' },
        { path: '/404', label: '404 Not Found', description: 'Page not found' },
      ],
    },
  ];

  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      background: themeColors.background,
      padding: '60px 20px',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ textAlign: 'center', marginBottom: 60 }}>
            <GlobalOutlined style={{ fontSize: 64, color: themeColors.primary, marginBottom: 24 }} />
            <Title level={1} style={{ color: themeColors.foreground, marginBottom: 16 }}>
              Sitemap
            </Title>
            <Text style={{ fontSize: 18, color: themeColors.mutedForeground }}>
              Complete overview of all pages and resources on LearnHub
            </Text>
          </div>

          <Row gutter={[24, 24]}>
            {sitemapSections.map((section, index) => (
              <Col xs={24} md={12} lg={8} key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card
                    style={{
                      background: themeColors.card,
                      borderColor: themeColors.border,
                      height: '100%',
                    }}
                  >
                    <div style={{ marginBottom: 16 }}>
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        marginBottom: 12,
                      }}>
                        <div style={{
                          width: 40,
                          height: 40,
                          borderRadius: 8,
                          background: themeColors.muted,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 20,
                          color: themeColors.primary,
                        }}>
                          {section.icon}
                        </div>
                        <Title level={4} style={{ margin: 0, color: themeColors.foreground }}>
                          {section.title}
                        </Title>
                      </div>
                      <Divider style={{ margin: '12px 0', borderColor: themeColors.border }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                      {section.links.map((link, linkIndex) => (
                        <Link
                          key={linkIndex}
                          to={link.path}
                          style={{
                            display: 'block',
                            padding: '8px 12px',
                            borderRadius: 6,
                            background: 'transparent',
                            border: `1px solid ${themeColors.border}`,
                            transition: 'all 0.2s ease',
                            textDecoration: 'none',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = themeColors.muted;
                            e.currentTarget.style.borderColor = themeColors.primary;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.borderColor = themeColors.border;
                          }}
                        >
                          <div style={{ color: themeColors.foreground, fontWeight: 500, marginBottom: 4 }}>
                            {link.label}
                          </div>
                          {link.description && (
                            <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                              {link.description}
                            </div>
                          )}
                        </Link>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              </Col>
            ))}
          </Row>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            style={{ marginTop: 60, textAlign: 'center' }}
          >
            <Card style={{
              background: themeColors.card,
              borderColor: themeColors.border,
              padding: 24,
            }}>
              <Title level={4} style={{ color: themeColors.foreground, marginBottom: 16 }}>
                Need Help Finding Something?
              </Title>
              <Text style={{ color: themeColors.mutedForeground, display: 'block', marginBottom: 24 }}>
                Can't find what you're looking for? Our support team is here to help.
              </Text>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{
                    padding: '12px 32px',
                    background: themeColors.primary,
                    color: themeColors.primaryForeground,
                    border: 'none',
                    borderRadius: 8,
                    fontSize: 16,
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  Contact Support
                </motion.button>
              </Link>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
