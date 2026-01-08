import { useNavigate } from 'react-router-dom';
import { Button, Typography, Space } from 'antd';
import { HomeOutlined, ReloadOutlined, WarningOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors, colors } from '../../theme/colors';
import { useMemo } from 'react';

const { Title, Text } = Typography;

export default function ServerErrorPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: themeColors.background,
      padding: '40px 20px',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', maxWidth: 600 }}
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div style={{ 
            fontSize: 120, 
            fontWeight: 900,
            background: `linear-gradient(135deg, ${colors.red.primary} 0%, ${colors.red.dark} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 20,
          }}>
            <WarningOutlined style={{ fontSize: 80, color: colors.red.primary }} />
            500
          </div>
        </motion.div>

        <Title level={2} style={{ color: themeColors.foreground, marginTop: 24 }}>
          Internal Server Error
        </Title>

        <Text style={{ fontSize: 16, color: themeColors.mutedForeground, display: 'block', marginBottom: 40 }}>
          Something went wrong on our end. We're working to fix the issue. Please try again later.
        </Text>

        <Space size="middle">
          <Button 
            size="large"
            icon={<ReloadOutlined />}
            onClick={handleReload}
            style={{ height: 48, padding: '0 32px' }}
          >
            Reload Page
          </Button>
          <Button 
            type="primary"
            size="large"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            style={{ height: 48, padding: '0 32px' }}
          >
            Go Home
          </Button>
        </Space>

        <motion.div
          animate={{ 
            rotate: [0, 5, -5, 5, 0],
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            repeatDelay: 1,
          }}
          style={{ marginTop: 60 }}
        >
          <svg width="200" height="200" viewBox="0 0 200 200">
            <circle 
              cx="100" 
              cy="100" 
              r="80" 
              fill="none" 
              stroke={colors.red.primary} 
              strokeWidth="4"
              opacity="0.3"
            />
            <path
              d="M 100 40 L 100 120"
              stroke={colors.red.primary}
              strokeWidth="8"
              strokeLinecap="round"
              opacity="0.5"
            />
            <circle
              cx="100"
              cy="150"
              r="8"
              fill={colors.red.primary}
              opacity="0.5"
            />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
