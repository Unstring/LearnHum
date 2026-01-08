import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Tag, Input, Button, Empty, Spin } from 'antd';
import {
  EyeOutlined,
  SearchOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { pressApi, type PressReleaseResponse } from '../../api/press';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { Search } = Input;

export default function PressPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const { data: releasesData, isLoading: releasesLoading } = useQuery({
    queryKey: ['press-releases', page, search, selectedCategory],
    queryFn: async () => {
      if (search) {
        return pressApi.search(search, { page, size: 9 });
      }
      if (selectedCategory) {
        return pressApi.getByCategory(selectedCategory, { page, size: 9 });
      }
      return pressApi.list({ page, size: 9 });
    },
    retry: false,
  });

  const { data: categories } = useQuery({
    queryKey: ['press-categories'],
    queryFn: () => pressApi.getCategories(),
    retry: false,
  });

  const releases = Array.isArray(releasesData?.data?.data) ? releasesData.data.data : [];
  const pagination = releasesData?.data?.meta?.pagination;
  const allCategories = Array.isArray(categories?.data) ? categories.data : [];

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
            Press Releases
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto 40px' }}
          >
            Latest news and announcements from our company
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ maxWidth: 600, margin: '0 auto' }}
          >
            <Search
              placeholder="Search press releases..."
              size="large"
              onSearch={setSearch}
              prefix={<SearchOutlined />}
              style={{ borderRadius: 12 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Categories Filter */}
      {allCategories.length > 0 && (
        <div style={{ padding: '40px 24px 0', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 40 }}>
              <Tag
                style={{
                  padding: '6px 16px',
                  fontSize: 14,
                  cursor: 'pointer',
                  borderRadius: 20,
                  border: selectedCategory === null ? `2px solid ${themeColors.foreground}` : `1px solid ${themeColors.border}`,
                  background: selectedCategory === null ? themeColors.foreground : themeColors.card,
                  color: selectedCategory === null ? themeColors.background : themeColors.foreground,
                }}
                onClick={() => setSelectedCategory(null)}
              >
                All
              </Tag>
              {allCategories.map((category: string) => (
                <Tag
                  key={category}
                  style={{
                    padding: '6px 16px',
                    fontSize: 14,
                    cursor: 'pointer',
                    borderRadius: 20,
                    border: selectedCategory === category ? `2px solid ${themeColors.foreground}` : `1px solid ${themeColors.border}`,
                    background: selectedCategory === category ? themeColors.foreground : themeColors.card,
                    color: selectedCategory === category ? themeColors.background : themeColors.foreground,
                  }}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category.replace(/_/g, ' ')}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Press Releases Grid */}
      <div style={{ padding: '40px 24px 80px' }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          {releasesLoading ? (
            <div style={{ textAlign: 'center', padding: 60 }}>
              <Spin size="large" />
            </div>
          ) : releases.length === 0 ? (
            <Empty description="No press releases found" />
          ) : (
            <>
              <Row gutter={[24, 24]}>
                {releases.map((release: PressReleaseResponse, index: number) => (
                  <Col xs={24} sm={12} lg={8} key={release.id}>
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
                              background: release.featuredImageUrl
                                ? `url(${release.featuredImageUrl}) center/cover`
                                : themeColors.muted,
                              borderRadius: '12px 12px 0 0',
                            }}
                          />
                        }
                        onClick={() => navigate(`/press/${release.slug}`)}
                      >
                        <div style={{ marginBottom: 12 }}>
                          <Tag>{release.category.replace(/_/g, ' ')}</Tag>
                        </div>
                        <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: themeColors.foreground, lineHeight: 1.4 }}>
                          {release.title}
                        </h3>
                        <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16, lineHeight: 1.6 }}>
                          {release.excerpt}
                        </p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${themeColors.border}` }}>
                          <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                            <CalendarOutlined /> {formatDate(release.releaseDate || release.createdAt)}
                          </div>
                          <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                            <EyeOutlined /> {release.viewCount}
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
