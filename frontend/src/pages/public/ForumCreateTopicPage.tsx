import { useMemo } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Card, Input, Select, Button, message, Form } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { forumApi, type ForumTopicRequest, type ForumCategoryResponse } from '../../api/forum';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { TextArea } = Input;

export default function ForumCreateTopicPage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const [form] = Form.useForm();

  const { data: categoriesData } = useQuery({
    queryKey: ['forum-categories'],
    queryFn: () => forumApi.getCategories(),
  });

  const createTopicMutation = useMutation({
    mutationFn: (data: ForumTopicRequest) => forumApi.createTopic(data),
    onSuccess: (response) => {
      message.success('Topic created successfully');
      navigate(`/forum/${response.data.slug}`);
    },
    onError: () => {
      message.error('Failed to create topic');
    },
  });

  const categories = categoriesData?.data || [];

  const handleSubmit = (values: { title: string; content: string; categoryId: number }) => {
    createTopicMutation.mutate(values);
  };

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Header */}
      <div style={{ background: themeColors.muted, padding: '40px 24px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/forum')}
            style={{ marginBottom: 24 }}
          >
            Back to Forum
          </Button>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 36, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Create New Topic
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 16, color: themeColors.mutedForeground }}
          >
            Share your question or start a discussion with the community
          </motion.p>
        </div>
      </div>

      {/* Form */}
      <div style={{ maxWidth: 900, margin: '0 auto', padding: '40px 24px' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Card
            style={{
              background: themeColors.card,
              border: `1px solid ${themeColors.border}`,
              borderRadius: 12,
            }}
            styles={{ body: { padding: 32 } }}
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleSubmit}
              requiredMark={false}
            >
              <Form.Item
                label={<span style={{ fontSize: 16, fontWeight: 600, color: themeColors.foreground }}>Category</span>}
                name="categoryId"
                rules={[{ required: true, message: 'Please select a category' }]}
              >
                <Select
                  size="large"
                  placeholder="Select a category"
                  style={{ borderRadius: 8 }}
                >
                  {categories.map((category: ForumCategoryResponse) => (
                    <Select.Option key={category.id} value={category.id}>
                      {category.icon && `${category.icon} `}{category.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>

              <Form.Item
                label={<span style={{ fontSize: 16, fontWeight: 600, color: themeColors.foreground }}>Title</span>}
                name="title"
                rules={[
                  { required: true, message: 'Please enter a title' },
                  { max: 200, message: 'Title must not exceed 200 characters' },
                ]}
              >
                <Input
                  size="large"
                  placeholder="Enter a descriptive title for your topic"
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>

              <Form.Item
                label={<span style={{ fontSize: 16, fontWeight: 600, color: themeColors.foreground }}>Content</span>}
                name="content"
                rules={[{ required: true, message: 'Please enter content' }]}
              >
                <TextArea
                  rows={12}
                  placeholder="Describe your question or topic in detail..."
                  style={{ borderRadius: 8 }}
                />
              </Form.Item>

              <Form.Item>
                <div style={{ display: 'flex', gap: 12 }}>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    loading={createTopicMutation.isPending}
                    style={{ borderRadius: 8 }}
                  >
                    Create Topic
                  </Button>
                  <Button
                    size="large"
                    onClick={() => navigate('/forum')}
                    style={{ borderRadius: 8 }}
                  >
                    Cancel
                  </Button>
                </div>
              </Form.Item>
            </Form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
