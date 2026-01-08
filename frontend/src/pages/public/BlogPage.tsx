import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Tag, Input, Button, Empty, Spin } from 'antd';
import {
  ClockCircleOutlined,
  EyeOutlined,
  UserOutlined,
  SearchOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { blogApi, type BlogPostResponse } from '../../api/blog';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { Search } = Input;

export default function BlogPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const { data: postsData, isLoading: postsLoading } = useQuery({
    queryKey: ['blog-posts', page, search, selectedTag],
    queryFn: async () => {
      if (search) {
        return blogApi.search(search, { page, size: 9 });
      }
      if (selectedTag) {
        return blogApi.getByTag(selectedTag, { page, size: 9 });
      }
      return blogApi.list({ page, size: 9 });
    },
    retry: false,
  });

  const { data: featuredPosts } = useQuery({
    queryKey: ['featured-posts'],
    queryFn: () => blogApi.getFeatured(3),
    retry: false,
  });

  const { data: tags } = useQuery({
    queryKey: ['blog-tags'],
    queryFn: () => blogApi.getTags(),
    retry: false,
  });

  // Extract data from API responses
  const posts = Array.isArray(postsData?.data) ? postsData.data : [];
  const pagination = postsData?.meta?.pagination;
  const featured = Array.isArray(featuredPosts?.data) ? featuredPosts.data : [];
  const allTags = Array.isArray(tags?.data) ? tags.data : [];

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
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
            Blog
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto 40px' }}
          >
            Insights, tutorials, and stories from the world of online learning
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ maxWidth: 600, margin: '0 auto' }}
          >
            <Search
              placeholder="Search articles..."
              size="large"
              onSearch={setSearch}
              prefix={<SearchOutlined />}
              style={{ borderRadius: 12 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Featured Posts */}
      {featured.length > 0 && !search && !selectedTag && (
        <div style={{ padding: '80px 24px', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 40, color: themeColors.foreground }}>
              Featured Articles
            </h2>
            <Row gutter={[24, 24]}>
              {featured.map((post: BlogPostResponse, index: number) => (
                <Col xs={24} md={8} key={post.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card
                      hoverable
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        height: '100%',
                        cursor: 'pointer',
                      }}
                      cover={
                        <div
                          style={{
                            height: 200,
                            background: post.featuredImageUrl
                              ? `url(${post.featuredImageUrl}) center/cover`
                              : themeColors.muted,
                            borderRadius: '12px 12px 0 0',
                          }}
                        />
                      }
                      onClick={() => navigate(`/blog/${post.slug}`)}
                    >
                      <Tag color="gold" style={{ marginBottom: 12 }}>Featured</Tag>
                      <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                        {post.title}
                      </h3>
                      <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16, lineHeight: 1.6 }}>
                        {post.excerpt}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: themeColors.mutedForeground }}>
                        <span>
                          <UserOutlined /> {post.author.firstName} {post.author.lastName}
                        </span>
                        <span>
                          <ClockCircleOutlined /> {post.readingTimeMinutes || 5} min
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      )}

      {/* Tags Filter */}
      {allTags.length > 0 && (
        <div style={{ padding: '40px 24px 0', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
              <Tag
                style={{
                  padding: '6px 16px',
                  fontSize: 14,
                  cursor: 'pointer',
                  borderRadius: 20,
                  border: selectedTag === null ? `2px solid ${themeColors.foreground}` : `1px solid ${themeColors.border}`,
                  background: selectedTag === null ? themeColors.foreground : themeColors.card,
                  color: selectedTag === null ? themeColors.background : themeColors.foreground,
                }}
                onClick={() => setSelectedTag(null)}
              >
                All
              </Tag>
              {allTags.map((tag: string) => (
                <Tag
                  key={tag}
                  style={{
                    padding: '6px 16px',
                    fontSize: 14,
                    cursor: 'pointer',
                    borderRadius: 20,
                    border: selectedTag === tag ? `2px solid ${themeColors.foreground}` : `1px solid ${themeColors.border}`,
                    background: selectedTag === tag ? themeColors.foreground : themeColors.card,
                    color: selectedTag === tag ? themeColors.background : themeColors.foreground,
                  }}
                  onClick={() => setSelectedTag(tag)}
                >
                  {tag}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Blog Posts Grid */}
      <div style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {postsLoading ? (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : posts.length === 0 ? (
            <Empty description="No blog posts found" />
          ) : (
            <>
              <Row gutter={[24, 24]}>
                {posts.map((post: BlogPostResponse, index: number) => (
                  <Col xs={24} sm={12} lg={8} key={post.id}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.05 }}
                      whileHover={{ y: -8 }}
                    >
                      <Card
                        hoverable
                        style={{
                          background: themeColors.card,
                          border: `1px solid ${themeColors.border}`,
                          borderRadius: 12,
                          height: '100%',
                          cursor: 'pointer',
                        }}
                        cover={
                          <div
                            style={{
                              height: 200,
                              background: post.featuredImageUrl
                                ? `url(${post.featuredImageUrl}) center/cover`
                                : themeColors.muted,
                              borderRadius: '12px 12px 0 0',
                            }}
                          />
                        }
                        onClick={() => navigate(`/blog/${post.slug}`)}
                      >
                        <div style={{ marginBottom: 12 }}>
                          {post.tags.slice(0, 2).map((tag) => (
                            <Tag key={tag} style={{ marginRight: 4 }}>{tag}</Tag>
                          ))}
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: themeColors.foreground, lineHeight: 1.4 }}>
                          {post.title}
                        </h3>
                        <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16, lineHeight: 1.6 }}>
                          {post.excerpt}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${themeColors.border}` }}>
                          <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                            <CalendarOutlined /> {formatDate(post.publishedAt || post.createdAt)}
                          </div>
                          <div style={{ display: 'flex', gap: 12, fontSize: 12, color: themeColors.mutedForeground }}>
                            <span><ClockCircleOutlined /> {post.readingTimeMinutes || 5}m</span>
                            <span><EyeOutlined /> {post.viewCount}</span>
                          </div>
                        </div>
                      </Card>
                    </motion.div>
                  </Col>
                ))}
              </Row>

              {/* Pagination */}
              {pagination && pagination.totalPages > 1 && (
                <div style={{ textAlign: 'center', marginTop: 40 }}>
                  <Button
                    disabled={!pagination.hasPrevious}
                    onClick={() => setPage(page - 1)}
                    style={{ marginRight: 8 }}
                  >
                    Previous
                  </Button>
                  <span style={{ margin: '0 16px', color: themeColors.foreground }}>
                    Page {pagination.page + 1} of {pagination.totalPages}
                  </span>
                  <Button
                    disabled={!pagination.hasNext}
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
