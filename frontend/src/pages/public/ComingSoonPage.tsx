import { useNavigate } from 'react-router-dom';
import { Button, Typography, Space, Input, Form, message } from 'antd';
import { HomeOutlined, RocketOutlined, MailOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useThemeStore } from '../../store/themeStore';
import { getThemeColors, colors } from '../../theme/colors';
import { useMemo, useState } from 'react';

const { Title, Text } = Typography;

export default function ComingSoonPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [loading, setLoading] = useState(false);

  const handleNotify = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      message.success('Thanks! We\'ll notify you when this feature launches.');
      setLoading(false);
    }, 1000);
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 56px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: themeColors.background,
      padding: '40px 20px',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Animated Background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: 'absolute',
          top: '10%',
          right: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${colors.blue.primary}20, ${colors.blue.dark}20)`,
          filter: 'blur(60px)',
          zIndex: 0,
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '10%',
          width: 400,
          height: 400,
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${colors.blue.dark}20, ${colors.blue.primary}20)`,
          filter: 'blur(80px)',
          zIndex: 0,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ textAlign: 'center', maxWidth: 700, position: 'relative', zIndex: 1 }}
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <RocketOutlined 
            style={{ 
              fontSize: 100, 
              color: colors.blue.primary,
              marginBottom: 24,
            }} 
          />
        </motion.div>

        <Title 
          level={1} 
          style={{ 
            fontSize: 56, 
            fontWeight: 900,
            color: themeColors.foreground,
            marginBottom: 16,
          }}
        >
          Coming Soon
        </Title>

        <Text style={{ 
          fontSize: 18, 
          color: themeColors.mutedForeground, 
          display: 'block', 
          marginBottom: 48,
          lineHeight: 1.6,
        }}>
          We're working hard to bring you something amazing. This feature is under development 
          and will be available soon. Stay tuned!
        </Text>

        {/* Notify Me Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            background: themeColors.card,
            border: `1px solid ${themeColors.border}`,
            borderRadius: 12,
            padding: 32,
            marginBottom: 32,
          }}
        >
          <Title level={4} style={{ color: themeColors.foreground, marginBottom: 16 }}>
            Get Notified When We Launch
          </Title>
          <Form onFinish={handleNotify} layout="vertical">
            <Form.Item
              name="email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined style={{ color: themeColors.mutedForeground }} />}
                placeholder="Enter your email address"
                style={{
                  height: 48,
                  background: themeColors.input,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 8,
                }}
              />
            </Form.Item>
            <Form.Item style={{ marginBottom: 0 }}>
              <Button
                type="primary"
                size="large"
                htmlType="submit"
                loading={loading}
                block
                style={{ height: 48, borderRadius: 8 }}
              >
                Notify Me
              </Button>
            </Form.Item>
          </Form>
        </motion.div>

        <Space size="middle">
          <Button 
            size="large"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            style={{ height: 48, padding: '0 32px' }}
          >
            Go Home
          </Button>
        </Space>

        {/* Countdown or Progress Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          style={{ marginTop: 60 }}
        >
          <Space direction="vertical" size="small">
            <Text style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
              Expected Launch
            </Text>
            <Title level={3} style={{ color: colors.blue.primary, margin: 0 }}>
              Q2 2026
            </Title>
          </Space>
        </motion.div>
      </motion.div>
    </div>
  );
}
