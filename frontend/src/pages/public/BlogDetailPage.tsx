import { useMemo, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Tag, Avatar, Spin, Button, Divider, Space, Typography } from 'antd';
import {
  ClockCircleOutlined,
  EyeOutlined,
  CalendarOutlined,
  ArrowLeftOutlined,
  UserOutlined,
  ShareAltOutlined,
  HeartOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { blogApi } from '../../api/blog';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import MarkdownContent from '../../components/common/MarkdownContent';

const { Title, Text, Paragraph } = Typography;

export default function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data, isLoading, error } = useQuery({
    queryKey: ['blog-post', slug],
    queryFn: () => blogApi.getBySlug(slug!),
    enabled: !!slug,
  });

  const incrementViewMutation = useMutation({
    mutationFn: () => blogApi.incrementView(slug!),
  });

  useEffect(() => {
    if (slug && data) {
      incrementViewMutation.mutate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, data]);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div
        style={{
          background: themeColors.background,
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div
        style={{
          background: themeColors.background,
          minHeight: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: 500 }}>
          <Title level={2} style={{ color: themeColors.foreground }}>
            Post not found
          </Title>
          <Paragraph style={{ color: themeColors.mutedForeground, fontSize: 16 }}>
            The blog post you're looking for doesn't exist or has been removed.
          </Paragraph>
          <Button type="primary" size="large" onClick={() => navigate('/blog')}>
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  const post = data;

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div
        style={{
          background: themeColors.card,
          borderBottom: `1px solid ${themeColors.border}`,
          padding: '40px 24px',
        }}
      >
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/blog')}
            style={{ marginBottom: 24 }}
            size="large"
          >
            Back to Blog
          </Button>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ marginBottom: 16 }}>
              {post.tags && post.tags.length > 0 && post.tags.slice(0, 3).map((tag: string) => (
                <Tag key={tag} style={{ fontSize: 14, padding: '4px 12px', marginRight: 8 }}>
                  {tag}
                </Tag>
              ))}
            </div>
            <Title
              level={1}
              style={{
                fontSize: 48,
                fontWeight: 800,
                marginBottom: 24,
                color: themeColors.foreground,
                lineHeight: 1.2,
              }}
            >
              {post.title}
            </Title>
            {post.excerpt && (
              <Paragraph
                style={{
                  fontSize: 20,
                  color: themeColors.mutedForeground,
                  marginBottom: 32,
                  lineHeight: 1.6,
                }}
              >
                {post.excerpt}
              </Paragraph>
            )}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                flexWrap: 'wrap',
                color: themeColors.mutedForeground,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar
                  size={48}
                  src={post.author?.profileImageUrl}
                  icon={<UserOutlined />}
                  style={{ background: themeColors.primary }}
                />
                <div>
                  <div style={{ fontWeight: 600, color: themeColors.foreground, fontSize: 16 }}>
                    {post.author?.firstName} {post.author?.lastName}
                  </div>
                  <div style={{ fontSize: 14, color: themeColors.mutedForeground }}>Author</div>
                </div>
              </div>
              <Divider type="vertical" style={{ height: 40, borderColor: themeColors.border }} />
              <Space size="large">
                <span style={{ fontSize: 14 }}>
                  <CalendarOutlined /> {formatDate(post.publishedAt || post.createdAt)}
                </span>
                <span style={{ fontSize: 14 }}>
                  <ClockCircleOutlined /> {post.readingTimeMinutes || 5} min read
                </span>
                <span style={{ fontSize: 14 }}>
                  <EyeOutlined /> {post.viewCount || 0} views
                </span>
              </Space>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Featured Image */}
      {post.featuredImageUrl && (
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 24px 0' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img
              src={post.featuredImageUrl}
              alt={post.title}
              style={{
                width: '100%',
                height: 'auto',
                maxHeight: 600,
                objectFit: 'cover',
                borderRadius: 16,
                boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* Content */}
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '60px 24px' }}>
        <div style={{ display: 'flex', gap: 40, flexDirection: 'row', flexWrap: 'wrap' }}>
          {/* Main Content */}
          <div style={{ flex: '1 1 700px', minWidth: 0 }}>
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
                styles={{ body: { padding: 48 } }}
              >
                <MarkdownContent content={post.content} />
              </Card>
            </motion.div>

            {/* Author Card */}
            {post.author && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                style={{ marginTop: 40 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <Avatar
                      size={100}
                      src={post.author.profileImageUrl}
                      icon={<UserOutlined />}
                      style={{ background: themeColors.primary }}
                    />
                    <div style={{ flex: 1 }}>
                      <Title
                        level={3}
                        style={{
                          fontSize: 24,
                          fontWeight: 700,
                          marginBottom: 8,
                          color: themeColors.foreground,
                        }}
                      >
                        {post.author.firstName} {post.author.lastName}
                      </Title>
                      <Text style={{ fontSize: 14, color: themeColors.mutedForeground }}>
                        Author
                      </Text>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Tags Section */}
            {post.tags && post.tags.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                style={{ marginTop: 40 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <Title
                    level={4}
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      marginBottom: 16,
                      color: themeColors.foreground,
                    }}
                  >
                    Tags
                  </Title>
                  <Space wrap>
                    {post.tags.map((tag: string) => (
                      <Tag
                        key={tag}
                        style={{
                          fontSize: 14,
                          padding: '6px 16px',
                          borderRadius: 20,
                          cursor: 'pointer',
                        }}
                      >
                        {tag}
                      </Tag>
                    ))}
                  </Space>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Sidebar */}
          <div style={{ flex: '0 0 300px', minWidth: 280 }}>
            <div style={{ position: 'sticky', top: 80 }}>
              {/* Share Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    marginBottom: 24,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <Title
                    level={5}
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 16,
                      color: themeColors.foreground,
                    }}
                  >
                    Share this post
                  </Title>
                  <Space direction="vertical" style={{ width: '100%' }}>
                    <Button
                      icon={<ShareAltOutlined />}
                      block
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                      }}
                    >
                      Copy Link
                    </Button>
                    <Button icon={<HeartOutlined />} block>
                      Save for Later
                    </Button>
                  </Space>
                </Card>
              </motion.div>

              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <Title
                    level={5}
                    style={{
                      fontSize: 16,
                      fontWeight: 700,
                      marginBottom: 16,
                      color: themeColors.foreground,
                    }}
                  >
                    Post Stats
                  </Title>
                  <Space direction="vertical" style={{ width: '100%' }} size="middle">
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ color: themeColors.mutedForeground }}>
                        <EyeOutlined /> Views
                      </span>
                      <span style={{ fontWeight: 600, color: themeColors.foreground }}>
                        {post.viewCount || 0}
                      </span>
                    </div>
                    <Divider style={{ margin: 0, borderColor: themeColors.border }} />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ color: themeColors.mutedForeground }}>
                        <ClockCircleOutlined /> Reading Time
                      </span>
                      <span style={{ fontWeight: 600, color: themeColors.foreground }}>
                        {post.readingTimeMinutes || 5} min
                      </span>
                    </div>
                    <Divider style={{ margin: 0, borderColor: themeColors.border }} />
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span style={{ color: themeColors.mutedForeground }}>
                        <CalendarOutlined /> Published
                      </span>
                      <span
                        style={{
                          fontWeight: 600,
                          color: themeColors.foreground,
                          fontSize: 12,
                          textAlign: 'right',
                        }}
                      >
                        {formatDate(post.publishedAt || post.createdAt)}
                      </span>
                    </div>
                  </Space>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
