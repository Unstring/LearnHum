import { useState, useMemo } from 'react';
import { Form, Input, Button, Divider, Checkbox } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, UserAddOutlined, LoginOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { authApi } from '../../api/auth';
import { useAuthStore } from '../../store/authStore';
import { colors, getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { message } from 'antd';

interface RegisterFormValues {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  confirmPassword: string;
  remember?: boolean;
}

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const onFinish = async (values: RegisterFormValues) => {
    setLoading(true);
    try {
      const response = await authApi.register({
        email: values.email,
        password: values.password,
        firstName: values.firstName,
        lastName: values.lastName,
      });

      message.success('Registration successful!');
      
      // Auto login after registration
      const { accessToken, refreshToken, user } = response.data;
      login(user, accessToken, refreshToken, values.remember || false);
      navigate('/dashboard');
    } catch (error) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Registration failed'
        : 'Registration failed';
      message.error(errorMessage);
    } finally {
      setLoading(false);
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
          background: `radial-gradient(circle, ${colors.green.primary}30, transparent)`,
          filter: 'blur(60px)',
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
          ease: 'linear',
        }}
        style={{
          position: 'absolute',
          bottom: '20%',
          left: '10%',
          width: 350,
          height: 350,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${colors.yellow.primary}30, transparent)`,
          filter: 'blur(80px)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{
          width: '100%',
          maxWidth: 500,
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
            Create Account
          </h1>
          <p style={{ color: themeColors.mutedForeground, fontSize: 16 }}>
            Join thousands of learners worldwide
          </p>
        </motion.div>

        <Form
          name="register"
          onFinish={onFinish}
          layout="vertical"
          size="large"
          requiredMark={false}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Form.Item
              name="firstName"
              rules={[{ required: true, message: 'First name required' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: themeColors.mutedForeground }} />}
                placeholder="First Name"
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${themeColors.border}`,
                }}
              />
            </Form.Item>

            <Form.Item
              name="lastName"
              rules={[{ required: true, message: 'Last name required' }]}
            >
              <Input
                prefix={<UserOutlined style={{ color: themeColors.mutedForeground }} />}
                placeholder="Last Name"
                style={{
                  height: 48,
                  borderRadius: 8,
                  border: `1px solid ${themeColors.border}`,
                }}
              />
            </Form.Item>
          </div>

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
            rules={[
              { required: true, message: 'Please enter your password' },
              { min: 8, message: 'Password must be at least 8 characters' },
            ]}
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

          <Form.Item
            name="confirmPassword"
            dependencies={['password']}
            rules={[
              { required: true, message: 'Please confirm your password' },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue('password') === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error('Passwords do not match'));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined style={{ color: themeColors.mutedForeground }} />}
              placeholder="Confirm Password"
              style={{
                height: 48,
                borderRadius: 8,
                border: `1px solid ${themeColors.border}`,
              }}
            />
          </Form.Item>

          <Form.Item>
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox style={{ color: themeColors.mutedForeground }}>
                I agree to the Terms of Service and Privacy Policy
              </Checkbox>
            </Form.Item>
          </Form.Item>

          <Form.Item>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
                icon={<UserAddOutlined />}
                style={{
                  height: 48,
                  fontSize: 16,
                  fontWeight: 600,
                  background: themeColors.primary,
                  border: 'none',
                  borderRadius: 8,
                }}
              >
                Create Account
              </Button>
            </motion.div>
          </Form.Item>

          <Divider style={{ borderColor: themeColors.border }}>
            <span style={{ color: themeColors.mutedForeground }}>OR</span>
          </Divider>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              block
              icon={<LoginOutlined />}
              onClick={() => navigate('/login')}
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
              Sign In Instead
            </Button>
          </motion.div>
        </Form>

        <div style={{ marginTop: 32, textAlign: 'center', color: themeColors.mutedForeground }}>
          <p style={{ fontSize: 14 }}>
            By creating an account, you agree to our{' '}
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
