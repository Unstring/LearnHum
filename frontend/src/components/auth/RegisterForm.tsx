import { Form, Input, Button, Checkbox } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, UserAddOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { message } from 'antd';
import type { ThemeColors } from '../../types';

interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  remember?: boolean;
}

interface RegisterFormProps {
  onSubmit: (values: RegisterFormValues) => Promise<void>;
  loading?: boolean;
  themeColors: ThemeColors;
}

export default function RegisterForm({ onSubmit, loading = false, themeColors }: RegisterFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = async (values: RegisterFormValues) => {
    try {
      await onSubmit(values);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Registration failed';
      message.error(errorMessage);
    }
  };

  return (
    <Form
      form={form}
      name="register"
      onFinish={handleSubmit}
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
    </Form>
  );
}
