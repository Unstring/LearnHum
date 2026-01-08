import { useMemo } from 'react';
import { Button } from 'antd';
import { HomeOutlined, RocketOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function PlaceholderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const getPageTitle = () => {
    const path = location.pathname.replace('/', '');
    return path.charAt(0).toUpperCase() + path.slice(1);
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 64px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: themeColors.background,
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          textAlign: 'center',
          maxWidth: 600,
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <RocketOutlined
            style={{
              fontSize: 120,
              color: themeColors.mutedForeground,
              marginBottom: 32,
            }}
          />
        </motion.div>

        <h1
          style={{
            fontSize: 48,
            fontWeight: 800,
            marginBottom: 16,
            color: themeColors.foreground,
          }}
        >
          {getPageTitle()}
        </h1>

        <p
          style={{
            fontSize: 20,
            color: themeColors.mutedForeground,
            marginBottom: 40,
            lineHeight: 1.6,
          }}
        >
          This page is coming soon. We're working hard to bring you amazing content.
        </p>

        <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            type="primary"
            size="large"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            style={{
              height: 48,
              padding: '0 32px',
              fontSize: 16,
              fontWeight: 600,
              borderRadius: 8,
            }}
          >
            Go Home
          </Button>
          <Button
            size="large"
            icon={<RocketOutlined />}
            onClick={() => navigate('/courses')}
            style={{
              height: 48,
              padding: '0 32px',
              fontSize: 16,
              fontWeight: 600,
              borderRadius: 8,
            }}
          >
            Browse Courses
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
