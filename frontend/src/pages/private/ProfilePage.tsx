import { useState } from 'react';
import { Card, Form, Input, Button, Avatar, Typography, Space, message, Row, Col } from 'antd';
import { UserOutlined, MailOutlined, SaveOutlined } from '@ant-design/icons';
import { useAuthStore } from '../../store/authStore';
import { usersApi } from '../../api/users';

const { Title, Text } = Typography;

interface ProfileFormValues {
  firstName: string;
  lastName: string;
  profileImageUrl?: string;
}

export default function ProfilePage() {
  const [loading, setLoading] = useState(false);
  const { user, setUser } = useAuthStore();
  const [form] = Form.useForm();

  const onFinish = async (values: ProfileFormValues) => {
    setLoading(true);
    try {
      const response = await usersApi.updateProfile({
        firstName: values.firstName,
        lastName: values.lastName,
        profileImageUrl: values.profileImageUrl,
      });

      setUser(response.data);
      message.success('Profile updated successfully');
    } catch (error) {
      const errorMessage = error instanceof Error && 'response' in error 
        ? (error as { response?: { data?: { message?: string } } }).response?.data?.message || 'Update failed'
        : 'Update failed';
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '24px', maxWidth: 800, margin: '0 auto' }}>
      <Card>
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center' }}>
            <Avatar 
              size={120} 
              src={user?.profileImageUrl}
              icon={<UserOutlined />}
              style={{ marginBottom: 16 }}
            />
            <Title level={3} style={{ marginBottom: 4 }}>
              {user?.firstName} {user?.lastName}
            </Title>
            <Text type="secondary">{user?.email}</Text>
          </div>

          <Form
            form={form}
            layout="vertical"
            onFinish={onFinish}
            initialValues={{
              firstName: user?.firstName,
              lastName: user?.lastName,
              email: user?.email,
              profileImageUrl: user?.profileImageUrl,
            }}
          >
            <Row gutter={16}>
              <Col xs={24} md={12}>
                <Form.Item
                  label="First Name"
                  name="firstName"
                  rules={[{ required: true, message: 'Please enter your first name' }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
              <Col xs={24} md={12}>
                <Form.Item
                  label="Last Name"
                  name="lastName"
                  rules={[{ required: true, message: 'Please enter your last name' }]}
                >
                  <Input prefix={<UserOutlined />} />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Email"
              name="email"
            >
              <Input prefix={<MailOutlined />} disabled />
            </Form.Item>

            <Form.Item
              label="Profile Image URL"
              name="profileImageUrl"
            >
              <Input placeholder="https://example.com/avatar.jpg" />
            </Form.Item>

            <Form.Item>
              <Button 
                type="primary" 
                htmlType="submit" 
                icon={<SaveOutlined />}
                loading={loading}
                block
                size="large"
              >
                Save Changes
              </Button>
            </Form.Item>
          </Form>

          <Card title="Account Information" size="small">
            <Space direction="vertical" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">Roles:</Text>
                <Text strong>{user?.roles.join(', ')}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text type="secondary">User ID:</Text>
                <Text code>{user?.id}</Text>
              </div>
            </Space>
          </Card>
        </Space>
      </Card>
    </div>
  );
}
