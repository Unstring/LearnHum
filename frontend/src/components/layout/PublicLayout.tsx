import { useState, useMemo } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { Layout, Button, Dropdown, Drawer, Menu } from 'antd';
import { 
  LoginOutlined, UserAddOutlined, 
  DashboardOutlined, MenuOutlined, SunOutlined, MoonOutlined,
  DesktopOutlined, ExpandOutlined, CompressOutlined, DownOutlined,
  HomeOutlined, BookOutlined, ReadOutlined, InfoCircleOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { useLayoutStore } from '../../store/layoutStore';
import { getThemeColors } from '../../theme/colors';
import Footer from './Footer';
import { 
  coursesMegaMenu, 
  resourcesMegaMenu, 
  companyMegaMenu,
  getAllNavigationItems,
  type MegaMenuConfig,
} from '../../config/navigation';

const { Header, Content } = Layout;

const PublicLayout = () => {
  const { isAuthenticated, user } = useAuthStore();
  const { mode, actualTheme, setMode } = useThemeStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isFullWidth, toggleFullWidth } = useLayoutStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  // Generic Mega Menu Renderer
  const renderMegaMenu = (config: MegaMenuConfig) => (
    <div style={{
      background: themeColors.card,
      border: `1px solid ${themeColors.border}`,
      borderRadius: 8,
      padding: 24,
      minWidth: config.sections.length > 1 ? 600 : 400,
      boxShadow: actualTheme === 'dark' 
        ? '0 8px 24px rgba(0, 0, 0, 0.4)' 
        : '0 8px 24px rgba(0, 0, 0, 0.12)',
    }}>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: config.sections.length > 1 ? '1fr 1fr' : '1fr', 
        gap: 24 
      }}>
        {config.sections.map((section, idx) => (
          <div key={idx}>
            {section.title && (
              <div style={{ 
                fontSize: 12, 
                fontWeight: 700, 
                color: themeColors.mutedForeground,
                marginBottom: 12,
                textTransform: 'uppercase',
                letterSpacing: '0.5px'
              }}>
                {section.title}
              </div>
            )}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {section.items.map(item => (
                <Button 
                  key={item.key}
                  type="text" 
                  icon={item.icon}
                  onClick={() => navigate(item.path)}
                  style={{ 
                    justifyContent: 'flex-start', 
                    color: themeColors.foreground,
                    height: 36,
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {config.footer && (
        <div style={{ 
          marginTop: 20, 
          paddingTop: 20, 
          borderTop: `1px solid ${themeColors.border}` 
        }}>
          <Button 
            type="primary" 
            icon={config.footer.icon}
            onClick={() => navigate(config.footer!.path)}
            block
          >
            {config.footer.label}
          </Button>
        </div>
      )}
    </div>
  );

  const toggleTheme = () => {
    if (mode === 'light') {
      setMode('dark');
    } else if (mode === 'dark') {
      setMode('system');
    } else {
      setMode('light');
    }
  };

  const getThemeIcon = () => {
    if (mode === 'system') return <DesktopOutlined />;
    return actualTheme === 'dark' ? <MoonOutlined /> : <SunOutlined />;
  };

  return (
    <Layout style={{ minHeight: '100vh', background: themeColors.background }}>
      <Header 
        style={{ 
          position: 'sticky', 
          top: 0, 
          zIndex: 1100, 
          width: '100%', 
          background: actualTheme === 'dark' 
            ? 'rgba(26, 26, 26, 0.95)' 
            : 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${themeColors.border}`,
          padding: 0,
          height: 56,
          lineHeight: '56px',
          boxShadow: actualTheme === 'dark'
            ? '0 2px 8px rgba(0, 0, 0, 0.3)'
            : '0 2px 8px rgba(0, 0, 0, 0.08)',
        }}
      >
        <div style={{ 
          maxWidth: isFullWidth ? '100%' : 1400, 
          margin: '0 auto', 
          padding: '0 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '100%',
        }}>
          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 40 }}>
            <Link 
              to="/" 
              style={{ 
                color: themeColors.foreground, 
                fontSize: 22, 
                fontWeight: 800,
                textDecoration: 'none',
                lineHeight: '56px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              LearnHub
            </Link>

            {/* Desktop Navigation */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-menu">
              <Link to="/" style={{ textDecoration: 'none' }}>
                <Button 
                  type="text" 
                  icon={<HomeOutlined />}
                  style={{ 
                    color: themeColors.foreground,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  Home
                </Button>
              </Link>

              <Dropdown 
                popupRender={() => renderMegaMenu(coursesMegaMenu)}
                trigger={['hover']}
                placement="bottomLeft"
                overlayStyle={{ zIndex: 1200 }}
              >
                <Button 
                  type="text" 
                  icon={<BookOutlined />}
                  style={{ 
                    color: themeColors.foreground,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  Courses <DownOutlined style={{ fontSize: 10 }} />
                </Button>
              </Dropdown>

              <Dropdown 
                popupRender={() => renderMegaMenu(resourcesMegaMenu)}
                trigger={['hover']}
                placement="bottomLeft"
                overlayStyle={{ zIndex: 1200 }}
              >
                <Button 
                  type="text" 
                  icon={<ReadOutlined />}
                  style={{ 
                    color: themeColors.foreground,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  Resources <DownOutlined style={{ fontSize: 10 }} />
                </Button>
              </Dropdown>

              <Dropdown 
                popupRender={() => renderMegaMenu(companyMegaMenu)}
                trigger={['hover']}
                placement="bottomLeft"
                overlayStyle={{ zIndex: 1200 }}
              >
                <Button 
                  type="text" 
                  icon={<InfoCircleOutlined />}
                  style={{ 
                    color: themeColors.foreground,
                    height: 36,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  Company <DownOutlined style={{ fontSize: 10 }} />
                </Button>
              </Dropdown>
            </nav>
          </div>

          {/* Right Side Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Button
              type="text"
              icon={isFullWidth ? <CompressOutlined /> : <ExpandOutlined />}
              onClick={toggleFullWidth}
              title={isFullWidth ? 'Constrained Width' : 'Full Width'}
              style={{ 
                color: themeColors.foreground,
                height: 36,
              }}
              className="desktop-menu"
            />

            <Button
              type="text"
              icon={getThemeIcon()}
              onClick={toggleTheme}
              title={`Theme: ${mode}`}
              style={{ 
                color: themeColors.foreground,
                height: 36,
              }}
            />

            {isAuthenticated ? (
              <>
                <span 
                  style={{ 
                    color: themeColors.mutedForeground,
                    fontSize: 14,
                    marginLeft: 8,
                  }} 
                  className="desktop-menu"
                >
                  Welcome, <strong style={{ color: themeColors.foreground }}>{user?.firstName}</strong>
                </span>
                <Button 
                  type="primary"
                  icon={<DashboardOutlined />}
                  onClick={() => navigate('/dashboard')}
                  style={{ 
                    height: 36,
                    marginLeft: 8,
                  }}
                >
                  Dashboard
                </Button>
              </>
            ) : (
              <>
                <Button 
                  icon={<LoginOutlined />}
                  onClick={() => navigate('/login')}
                  className="desktop-menu"
                  style={{ 
                    color: themeColors.foreground,
                    height: 36,
                  }}
                >
                  Login
                </Button>
                <Button 
                  type="primary" 
                  icon={<UserAddOutlined />}
                  onClick={() => navigate('/register')}
                  style={{ 
                    height: 36,
                  }}
                >
                  Register
                </Button>
              </>
            )}

            <Button
              type="text"
              icon={<MenuOutlined />}
              onClick={() => setMobileMenuOpen(true)}
              className="mobile-menu-button"
              style={{ 
                color: themeColors.foreground,
                height: 36,
              }}
            />
          </div>
        </div>
      </Header>

      <Drawer
        title="Menu"
        placement="right"
        onClose={() => setMobileMenuOpen(false)}
        open={mobileMenuOpen}
        styles={{
          body: { padding: 0 },
        }}
        zIndex={1300}
      >
        <Menu
          mode="vertical"
          style={{ border: 'none' }}
          items={[
            ...getAllNavigationItems().map(item => ({
              key: item.key,
              label: item.label,
              icon: item.icon,
              onClick: () => { 
                if (item.path !== '#') {
                  navigate(item.path); 
                  setMobileMenuOpen(false); 
                }
              },
            })),
            { type: 'divider' as const },
            ...(!isAuthenticated ? [
              {
                key: 'login',
                label: 'Login',
                icon: <LoginOutlined />,
                onClick: () => { navigate('/login'); setMobileMenuOpen(false); },
              },
              {
                key: 'register',
                label: 'Register',
                icon: <UserAddOutlined />,
                onClick: () => { navigate('/register'); setMobileMenuOpen(false); },
              },
            ] : [
              {
                key: 'dashboard',
                label: 'Dashboard',
                icon: <DashboardOutlined />,
                onClick: () => { navigate('/dashboard'); setMobileMenuOpen(false); },
              },
            ]),
          ]}
        />
      </Drawer>

      <Content style={{ flex: 1, position: 'relative', zIndex: 1 }}>
        <Outlet />
      </Content>

      <Footer isFullWidth={isFullWidth} />

      <style>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-button {
            display: none !important;
          }
        }
      `}</style>
    </Layout>
  );
};

export default PublicLayout;
