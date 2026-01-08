import { useState, useMemo } from 'react';
import { Form, Input, Button, Checkbox, Divider } from 'antd';
import { MailOutlined, LockOutlined, LoginOutlined, UserAddOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../hooks/useAuth';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

interface LoginFormValues {
  email: string;
  password: string;
  remember?: boolean;
}

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { handleLogin } = useAuth();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    const success = await handleLogin(values.email, values.password, values.remember || false);
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: themeColors.background,
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Animated background */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: 300,
          height: 300,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.blue.primary}30, transparent)`,
          filter: 'blur(60px)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: 450,
          background: themeColors.card,
          border: `1px solid ${themeColors.cardBorder}`,
          borderRadius: 8,
          padding: 48,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: 'center', marginBottom: 40 }}
        >
          <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: themeColors.foreground }}>
            Welcome Back
          </h1>
          <p style={{ color: themeColors.mutedForeground, fontSize: 16 }}>
            Sign in to continue your learning journey
          </p>
        </motion.div>

        <Form
          name="login"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          requiredMark={false}
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' },
            ]}
          >
            <Input
              prefix={<MailOutlined style={{ color: themeColors.mutedForeground }} />}
              placeholder="Email address"
              style={{
                height: 48,
                borderRadius: 8,
                border: `1px solid ${themeColors.border}`,
              }}
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: themeColors.mutedForeground }} />}
              placeholder="Password"
              style={{
                height: 48,
                borderRadius: 8,
                border: `1px solid ${themeColors.border}`,
              }}
            />
          </Form.Item>

          <Form.Item>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Form.Item name="remember" valuePropName="checked" noStyle>
                <Checkbox style={{ color: themeColors.mutedForeground }}>Remember me</Checkbox>
              </Form.Item>
              <Link to="/forgot-password" style={{ color: colors.blue.primary }}>
                Forgot password?
              </Link>
            </div>
          </Form.Item>

          <Form.Item>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                icon={<LoginOutlined />}
                style={{
                  height: 48,
                  fontSize: 16,
                  fontWeight: 600,
                  background: themeColors.primary,
                  border: 'none',
                  borderRadius: 8,
                }}
              >
                Sign In
              </Button>
            </motion.div>
          </Form.Item>

          <Divider style={{ borderColor: themeColors.border }}>
            <span style={{ color: themeColors.mutedForeground }}>OR</span>
          </Divider>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              block
              icon={<UserAddOutlined />}
              onClick={() => navigate('/register')}
              style={{
                height: 48,
                fontSize: 16,
                fontWeight: 600,
                background: themeColors.secondary,
                color: themeColors.secondaryForeground,
                border: `2px solid ${themeColors.border}`,
                borderRadius: 8,
              }}
            >
              Create Account
            </Button>
          </motion.div>
        </Form>

        <div style={{ marginTop: 32, textAlign: 'center', color: themeColors.mutedForeground }}>
          <p style={{ fontSize: 14 }}>
            By signing in, you agree to our{' '}
            <Link to="/terms" style={{ color: colors.blue.primary }}>
              Terms of Service
            </Link>{' '}
            and{' '}
            <Link to="/privacy" style={{ color: colors.blue.primary }}>
              Privacy Policy
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
