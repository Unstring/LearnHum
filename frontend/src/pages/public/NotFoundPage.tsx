import { useNavigate } from 'react-router-dom';
import { Button, Typography, Space } from 'antd';
import { HomeOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors } from '../../theme/colors';
import { useMemo } from 'react';

const { Title, Text } = Typography;

export default function NotFoundPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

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
          <Title 
            level={1} 
            style={{ 
              fontSize: 120, 
              fontWeight: 900, 
              margin: 0,
              color: themeColors.foreground,
            }}
          >
            404
          </Title>
        </motion.div>

        <Title level={2} style={{ color: themeColors.foreground, marginTop: 24 }}>
          Page Not Found
        </Title>

        <Text style={{ fontSize: 16, color: themeColors.mutedForeground, display: 'block', marginBottom: 40 }}>
          Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
        </Text>

        <Space size="middle">
          <Button 
            size="large"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate(-1)}
            style={{ height: 48, padding: '0 32px' }}
          >
            Go Back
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
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.3 }}
          transition={{ duration: 1, delay: 0.5 }}
          style={{ marginTop: 60 }}
        >
          <svg width="300" height="200" viewBox="0 0 300 200" style={{ opacity: 0.5 }}>
            <circle cx="150" cy="100" r="80" fill="none" stroke={themeColors.border} strokeWidth="2" />
            <circle cx="150" cy="100" r="60" fill="none" stroke={themeColors.border} strokeWidth="2" />
            <circle cx="150" cy="100" r="40" fill="none" stroke={themeColors.border} strokeWidth="2" />
            <line x1="150" y1="20" x2="150" y2="180" stroke={themeColors.border} strokeWidth="2" />
            <line x1="70" y1="100" x2="230" y2="100" stroke={themeColors.border} strokeWidth="2" />
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
