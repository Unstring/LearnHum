import { useMemo } from 'react';
import { Button } from 'antd';
import { HomeOutlined, RocketOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

export default function ComingSoonPage() {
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
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, -8, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <RocketOutlined
            style={{
              fontSize: 96,
              color: '#3B82F6',
              marginBottom: 32,
            }}
          />
        </motion.div>

        <div style={{
          fontSize: 36,
          fontWeight: 800,
          color: themeColors.foreground,
          marginBottom: 16,
        }}>
          Coming Soon
        </div>

        <div style={{
          fontSize: 16,
          color: themeColors.mutedForeground,
          marginBottom: 40,
          lineHeight: 1.6,
        }}>
          We're working hard to bring you this feature. Stay tuned for updates!
        </div>

        <Button
          type="primary"
          size="large"
          icon={<HomeOutlined />}
          onClick={() => navigate('/dashboard')}
          style={{
            height: 48,
            paddingLeft: 32,
            paddingRight: 32,
            fontSize: 16,
            fontWeight: 600,
            borderRadius: 10,
          }}
        >
          Back to Dashboard
        </Button>
      </motion.div>
    </div>
  );
}
