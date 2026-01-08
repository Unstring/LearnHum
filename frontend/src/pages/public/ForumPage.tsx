import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Tag, Input, Button, Empty, Spin, Badge } from 'antd';
import {
  MessageOutlined,
  EyeOutlined,
  UserOutlined,
  SearchOutlined,
  PushpinOutlined,
  LockOutlined,
  CheckCircleOutlined,
  CommentOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { forumApi, type ForumTopicResponse, type ForumCategoryResponse } from '../../api/forum';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { getIconComponentWithStyle } from '../../utils/iconMapper';

const { Search } = Input;

export default function ForumPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [page, setPage] = useState(0);

  const { data: categoriesData, error: categoriesError } = useQuery({
    queryKey: ['forum-categories'],
    queryFn: () => forumApi.getCategories(),
    retry: false,
  });

  const { data: topicsData, isLoading: topicsLoading, error: topicsError } = useQuery({
    queryKey: ['forum-topics', page, search, selectedCategory],
    queryFn: async () => {
      if (search) {
        return forumApi.searchTopics(search, { page, size: 20 });
      }
      if (selectedCategory) {
        return forumApi.getTopicsByCategory(selectedCategory, { page, size: 20 });
      }
      return forumApi.getTopics({ page, size: 20 });
    },
    retry: false,
  });

  const categories = categoriesData?.data || [];
  const topics = Array.isArray(topicsData?.data?.data) ? topicsData.data.data : [];

  // Show coming soon if there's an error or no data structure (forum not set up yet)
  if (categoriesError || topicsError || (!topicsLoading && !Array.isArray(topicsData?.data?.data))) {
    return (
      <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
        <div style={{ background: themeColors.muted, padding: '80px 24px' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ fontSize: 56, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
            >
              Community Forum
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}
            >
              Coming Soon
            </motion.p>
          </div>
        </div>
        <div style={{ padding: '80px 24px' }}>
          <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
            <Card
              style={{
                background: themeColors.card,
                border: `1px solid ${themeColors.border}`,
                borderRadius: 12,
              }}
              styles={{ body: { padding: 60 } }}
            >
              <h2 style={{ fontSize: 32, fontWeight: 700, marginBottom: 16, color: themeColors.foreground }}>
                Forum Coming Soon
              </h2>
              <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginBottom: 24 }}>
                We're building a community space for discussions and knowledge sharing. Check back soon!
              </p>
              <Button size="large" onClick={() => navigate('/help')}>
                Visit Help Center
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatDate(dateString);
  };

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Community Forum
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto 40px' }}
          >
            Ask questions, share knowledge, and connect with the community
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ maxWidth: 600, margin: '0 auto 24px' }}
          >
            <Search
              placeholder="Search topics..."
              size="large"
              onSearch={setSearch}
              prefix={<SearchOutlined />}
              style={{ borderRadius: 12 }}
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <Button
              type="primary"
              size="large"
              onClick={() => navigate('/forum/new')}
              style={{ borderRadius: 8 }}
            >
              Create New Topic
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div style={{ padding: '60px 24px 0', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
              Categories
            </h2>
            <Row gutter={[16, 16]}>
              <Col xs={24} sm={12} md={8} lg={6}>
                <Card
                  hoverable
                  style={{
                    background: selectedCategory === null ? themeColors.foreground : themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    cursor: 'pointer',
                  }}
                  styles={{ body: { padding: 20 } }}
                  onClick={() => setSelectedCategory(null)}
                >
                  <div style={{ textAlign: 'center' }}>
                    <CommentOutlined style={{ fontSize: 32, color: selectedCategory === null ? themeColors.background : themeColors.foreground, marginBottom: 12 }} />
                    <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: selectedCategory === null ? themeColors.background : themeColors.foreground }}>
                      All Topics
                    </h3>
                  </div>
                </Card>
              </Col>
              {categories.map((category: ForumCategoryResponse) => (
                <Col xs={24} sm={12} md={8} lg={6} key={category.id}>
                  <Card
                    hoverable
                    style={{
                      background: selectedCategory === category.id ? themeColors.foreground : themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      cursor: 'pointer',
                    }}
                    styles={{ body: { padding: 20 } }}
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 32, marginBottom: 12, color: selectedCategory === category.id ? themeColors.background : (category.color || themeColors.foreground) }}>
                        {getIconComponentWithStyle(category.icon, { fontSize: 32 })}
                      </div>
                      <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 4, color: selectedCategory === category.id ? themeColors.background : themeColors.foreground }}>
                        {category.name}
                      </h3>
                      <p style={{ fontSize: 12, color: selectedCategory === category.id ? themeColors.background : themeColors.mutedForeground, marginBottom: 8 }}>
                        {category.description}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'center', gap: 12, fontSize: 12, color: selectedCategory === category.id ? themeColors.background : themeColors.mutedForeground }}>
                        <span>{category.topicCount} topics</span>
                        <span>•</span>
                        <span>{category.postCount} posts</span>
                      </div>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      )}

      {/* Topics List */}
      <div style={{ padding: '60px 24px 80px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
            {selectedCategory ? categories.find((c: ForumCategoryResponse) => c.id === selectedCategory)?.name : 'All Topics'}
          </h2>
          {topicsLoading ? (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : topics.length === 0 ? (
            <Empty description="No topics found" />
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {topics.map((topic: ForumTopicResponse, index: number) => (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                  >
                    <Card
                      hoverable
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        cursor: 'pointer',
                      }}
                      styles={{ body: { padding: 24 } }}
                      onClick={() => navigate(`/forum/${topic.slug}`)}
                    >
                      <Row gutter={16} align="middle">
                        <Col flex="auto">
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            {topic.isPinned && (
                              <Tag icon={<PushpinOutlined />} color="gold">Pinned</Tag>
                            )}
                            {topic.isLocked && (
                              <Tag icon={<LockOutlined />} color="default">Locked</Tag>
                            )}
                            {topic.isSolved && (
                              <Tag icon={<CheckCircleOutlined />} color="success">Solved</Tag>
                            )}
                            <Tag>{topic.category.name}</Tag>
                          </div>
                          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
                            {topic.title}
                          </h3>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 13, color: themeColors.mutedForeground }}>
                            <span>
                              <UserOutlined /> {topic.author.firstName} {topic.author.lastName}
                            </span>
                            <span>•</span>
                            <span>{formatTime(topic.createdAt)}</span>
                            {topic.lastReplyAt && (
                              <>
                                <span>•</span>
                                <span>Last reply {formatTime(topic.lastReplyAt)}</span>
                              </>
                            )}
                          </div>
                        </Col>
                        <Col>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, textAlign: 'center' }}>
                            <Badge count={topic.replyCount} showZero style={{ backgroundColor: themeColors.muted }}>
                              <MessageOutlined style={{ fontSize: 24, color: themeColors.mutedForeground }} />
                            </Badge>
                            <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                              <EyeOutlined /> {topic.viewCount}
                            </div>
                          </div>
                        </Col>
                      </Row>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {topicsData?.data?.meta?.pagination && (
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                  <Button
                    disabled={!topicsData.data.meta.pagination.hasPrevious}
                    onClick={() => setPage(page - 1)}
                    style={{ marginRight: 8 }}
                  >
                    Previous
                  </Button>
                  <span style={{ margin: '0 16px', color: themeColors.foreground }}>
                    Page {topicsData.data.meta.pagination.page + 1} of {topicsData.data.meta.pagination.totalPages}
                  </span>
                  <Button
                    disabled={!topicsData.data.meta.pagination.hasNext}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
