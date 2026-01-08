import { Form, Input, Button, Checkbox } from 'antd';
import { MailOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { message } from 'antd';
import type { ThemeColors } from '../../types';

interface LoginFormValues {
  email: string;
  password: string;
  remember: boolean;
}

interface LoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>;
  loading?: boolean;
  themeColors: ThemeColors;
}

export default function LoginForm({ onSubmit, loading = false, themeColors }: LoginFormProps) {
  const [form] = Form.useForm();

  const handleSubmit = async (values: LoginFormValues) => {
    try {
      await onSubmit(values);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Login failed';
      message.error(errorMessage);
    }
  };

  return (
    <Form
      form={form}
      name="login"
      onFinish={handleSubmit}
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
    </Form>
  );
}
