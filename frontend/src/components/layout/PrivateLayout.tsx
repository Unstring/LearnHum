import { useState, useMemo } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Layout, Avatar, Dropdown, Space, Button } from 'antd';
import {
  DashboardOutlined,
  BookOutlined,
  TeamOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  SunOutlined,
  MoonOutlined,
  DesktopOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
} from '@ant-design/icons';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import { useLayoutStore } from '../../store/layoutStore';
import { getThemeColors } from '../../theme/colors';
import { authApi } from '../../api/auth';

const { Header, Content } = Layout;

interface MenuItem {
  key: string;
  path: string;
  icon: React.ReactNode;
  label: string;
}

const PrivateLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { isFullWidth, toggleFullWidth } = useLayoutStore();
  const { user, logout, refreshToken } = useAuthStore();
  const { mode, actualTheme, setMode } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      if (refreshToken) {
        await authApi.logout(refreshToken);
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      logout();
      navigate('/login');
    }
  };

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

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
    },
    { type: 'divider' as const },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
      danger: true,
    },
  ];

  const menuItems: MenuItem[] = [
    {
      key: 'dashboard',
      path: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: 'enrollments',
      path: '/my-enrollments',
      icon: <BookOutlined />,
      label: 'My Enrollments',
    },
    {
      key: 'organizations',
      path: '/organizations',
      icon: <TeamOutlined />,
      label: 'Organizations',
    },
  ];

  const isActive = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <Layout style={{ minHeight: '100vh', background: themeColors.background }}>
      <div
        style={{
          maxWidth: isFullWidth ? '100%' : '1600px',
          margin: '0 auto',
          width: '100%',
          minHeight: '100vh',
          display: 'flex',
          transition: 'max-width 0.3s ease',
          position: 'relative',
        }}
      >
        {/* Custom Sidebar */}
        <div
          style={{
            width: collapsed ? 80 : 260,
            minWidth: collapsed ? 80 : 260,
            height: '100vh',
            position: 'sticky',
            left: 0,
            top: 0,
            background: themeColors.card,
            borderRight: `1px solid ${themeColors.border}`,
            transition: 'width 0.2s ease, min-width 0.2s ease',
            zIndex: 100,
            display: 'flex',
            flexDirection: 'column',
          }}
        >
        {/* Logo */}
        <div
          style={{
            height: 64,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderBottom: `1px solid ${themeColors.border}`,
            color: themeColors.foreground,
            fontSize: collapsed ? 20 : 24,
            fontWeight: 800,
            letterSpacing: collapsed ? '0' : '-0.5px',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
          onClick={() => navigate('/dashboard')}
        >
          {collapsed ? 'LH' : 'LearnHub'}
        </div>

        {/* Menu Items */}
        <nav
          style={{
            flex: 1,
            padding: '16px 12px',
            overflowY: 'auto',
            overflowX: 'hidden',
          }}
        >
          {menuItems.map((item) => {
            const active = isActive(item.path);
            return (
              <div
                key={item.key}
                onClick={() => navigate(item.path)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: collapsed ? '14px 0' : '14px 16px',
                  marginBottom: 6,
                  borderRadius: 10,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  background: active 
                    ? (actualTheme === 'dark' ? '#FFFFFF' : '#000000')
                    : 'transparent',
                  color: active 
                    ? (actualTheme === 'dark' ? '#000000' : '#FFFFFF')
                    : themeColors.foreground,
                  fontWeight: active ? 600 : 500,
                  fontSize: 15,
                  justifyContent: collapsed ? 'center' : 'flex-start',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = actualTheme === 'dark' 
                      ? 'rgba(255, 255, 255, 0.1)' 
                      : 'rgba(0, 0, 0, 0.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <span
                  style={{
                    fontSize: 20,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: active 
                      ? (actualTheme === 'dark' ? '#000000' : '#FFFFFF')
                      : themeColors.foreground,
                    transition: 'color 0.2s ease',
                  }}
                >
                  {item.icon}
                </span>
                {!collapsed && (
                  <span
                    style={{
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {item.label}
                  </span>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Main Layout */}
      <Layout
        style={{
          flex: 1,
          background: themeColors.background,
        }}
      >
        <Header
          style={{
            padding: '0 24px',
            background: themeColors.card,
            borderBottom: `1px solid ${themeColors.border}`,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: 64,
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            boxShadow: actualTheme === 'dark'
              ? '0 2px 8px rgba(0, 0, 0, 0.3)'
              : '0 2px 8px rgba(0, 0, 0, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <Button
              type="text"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed(!collapsed)}
              style={{
                fontSize: 18,
                width: 40,
                height: 40,
                color: themeColors.foreground,
              }}
            />
            <h2 style={{ margin: 0, color: themeColors.foreground, fontSize: 20, fontWeight: 700 }}>
              {menuItems.find(item => isActive(item.path))?.label || 'Dashboard'}
            </h2>
          </div>

          <Space size="middle">
            <Button
              type="text"
              icon={isFullWidth ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
              onClick={toggleFullWidth}
              title={isFullWidth ? 'Exit Full Width' : 'Full Width'}
              style={{
                color: themeColors.foreground,
                width: 40,
                height: 40,
              }}
            />
            <Button
              type="text"
              icon={getThemeIcon()}
              onClick={toggleTheme}
              title={`Theme: ${mode}`}
              style={{
                color: themeColors.foreground,
                width: 40,
                height: 40,
              }}
            />
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Space style={{ cursor: 'pointer' }}>
                <Avatar
                  icon={<UserOutlined />}
                  src={user?.profileImageUrl}
                  style={{
                    background: themeColors.muted,
                    color: themeColors.foreground,
                  }}
                />
                <span style={{ color: themeColors.foreground, fontWeight: 500 }}>
                  {user?.firstName} {user?.lastName}
                </span>
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            background: themeColors.background,
            minHeight: 'calc(100vh - 64px)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
      </div>
    </Layout>
  );
};

export default PrivateLayout;
