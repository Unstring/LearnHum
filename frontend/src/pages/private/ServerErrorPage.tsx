import { useMemo } from 'react';
import { Button } from 'antd';
import { HomeOutlined, ReloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function ServerErrorPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: themeColors.background,
        padding: 24,
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        style={{
          textAlign: 'center',
          maxWidth: 600,
          background: themeColors.card,
          borderRadius: 16,
          padding: 64,
          border: `1px solid ${themeColors.border}`,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div style={{ 
            fontSize: 120, 
            fontWeight: 900, 
            color: '#EF4444',
            lineHeight: 1,
            marginBottom: 24,
          }}>
            500
          </div>
          <div style={{ 
            fontSize: 24, 
            fontWeight: 700, 
            color: themeColors.foreground,
            marginBottom: 16,
          }}>
            Server Error
          </div>
          <div style={{ 
            fontSize: 16, 
            color: themeColors.mutedForeground,
            marginBottom: 40,
            lineHeight: 1.6,
          }}>
            Sorry, something went wrong on our end. Please try again later.
          </div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
            <Button
              type="primary"
              icon={<HomeOutlined />}
              onClick={() => navigate('/dashboard')}
              size="large"
              style={{ 
                height: 48,
                paddingLeft: 24,
                paddingRight: 24,
                fontWeight: 600,
                borderRadius: 10,
              }}
            >
              Go to Dashboard
            </Button>
            <Button
              icon={<ReloadOutlined />}
              onClick={() => window.location.reload()}
              size="large"
              style={{ 
                height: 48,
                paddingLeft: 24,
                paddingRight: 24,
                fontWeight: 600,
                borderRadius: 10,
              }}
            >
              Reload Page
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
