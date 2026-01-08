import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Row, Col, Card, Input, Empty, Spin, Badge } from 'antd';
import {
  SearchOutlined,
  EyeOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { helpApi, type HelpArticleResponse, type HelpCategoryResponse } from '../../api/help';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { getIconComponentWithStyle } from '../../utils/iconMapper';

const { Search } = Input;

export default function HelpPage() {
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);

  const { data: categoriesData } = useQuery({
    queryKey: ['help-categories'],
    queryFn: () => helpApi.getCategories(),
  });

  const { data: featuredData } = useQuery({
    queryKey: ['help-featured'],
    queryFn: () => helpApi.getFeaturedArticles(6),
  });

  const { data: articlesData, isLoading: articlesLoading } = useQuery({
    queryKey: ['help-articles', search, selectedCategory],
    queryFn: async () => {
      if (search) {
        return helpApi.searchArticles(search, { page: 0, size: 50 });
      }
      if (selectedCategory) {
        return helpApi.getArticlesByCategory(selectedCategory, { page: 0, size: 50 });
      }
      return helpApi.getArticles({ page: 0, size: 50 });
    },
  });

  const categories = categoriesData?.data || [];
  const featured = featuredData?.data || [];
  const articles = articlesData?.data?.data || [];

  return (
    <div style={{ background: themeColors.background, minHeight: 'calc(100vh - 64px)' }}>
      {/* Hero Section */}
      <div style={{ background: themeColors.muted, padding: '80px 24px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ fontSize: 56, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
          >
            Help Center
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto 40px' }}
          >
            Find answers to your questions and learn how to get the most out of our platform
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{ maxWidth: 600, margin: '0 auto' }}
          >
            <Search
              placeholder="Search for help articles..."
              size="large"
              onSearch={setSearch}
              prefix={<SearchOutlined />}
              style={{ borderRadius: 12 }}
            />
          </motion.div>
        </div>
      </div>

      {/* Featured Articles */}
      {featured.length > 0 && !search && !selectedCategory && (
        <div style={{ padding: '80px 24px', background: themeColors.background }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, marginBottom: 40, color: themeColors.foreground }}>
              Popular Articles
            </h2>
            <Row gutter={[24, 24]}>
              {featured.map((article: HelpArticleResponse, index: number) => (
                <Col xs={24} md={12} lg={8} key={article.id}>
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
                      styles={{ body: { padding: 24 } }}
                      onClick={() => navigate(`/help/${article.slug}`)}
                    >
                      <div style={{ fontSize: 32, marginBottom: 16 }}>
                        {getIconComponentWithStyle(article.icon, { fontSize: 32, color: themeColors.foreground })}
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                        {article.title}
                      </h3>
                      <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16, lineHeight: 1.6 }}>
                        {article.excerpt}
                      </p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 16, borderTop: `1px solid ${themeColors.border}` }}>
                        <span style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                          <EyeOutlined /> {article.viewCount} views
                        </span>
                        <RightOutlined style={{ color: themeColors.mutedForeground }} />
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      )}

      {/* Categories */}
      {categories.length > 0 && !search && (
        <div style={{ padding: '60px 24px', background: themeColors.background }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 32, color: themeColors.foreground }}>
              Browse by Category
            </h2>
            <Row gutter={[24, 24]}>
              {categories.map((category: HelpCategoryResponse, index: number) => (
                <Col xs={24} sm={12} md={8} key={category.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.05 }}
                  >
                    <Card
                      hoverable
                      style={{
                        background: selectedCategory === category.id ? themeColors.foreground : themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        cursor: 'pointer',
                      }}
                      styles={{ body: { padding: 24 } }}
                      onClick={() => setSelectedCategory(selectedCategory === category.id ? null : category.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                        <div style={{ fontSize: 32, flexShrink: 0 }}>
                          {getIconComponentWithStyle(category.icon, { fontSize: 32, color: selectedCategory === category.id ? themeColors.background : (category.color || themeColors.foreground) })}
                        </div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: selectedCategory === category.id ? themeColors.background : themeColors.foreground }}>
                            {category.name}
                          </h3>
                          <p style={{ fontSize: 14, color: selectedCategory === category.id ? themeColors.background : themeColors.mutedForeground, marginBottom: 12 }}>
                            {category.description}
                          </p>
                          <Badge
                            count={`${category.articleCount} articles`}
                            style={{
                              backgroundColor: selectedCategory === category.id ? themeColors.background : themeColors.muted,
                              color: selectedCategory === category.id ? themeColors.foreground : themeColors.mutedForeground,
                            }}
                          />
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>
          </div>
        </div>
      )}

      {/* Articles List */}
      {(search || selectedCategory) && (
        <div style={{ padding: '60px 24px 80px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 24, color: themeColors.foreground }}>
              {search ? `Search results for "${search}"` : 'Articles'}
            </h2>
            {articlesLoading ? (
              <div style={{ textAlign: 'center', padding: 60 }}>
                <Spin size="large" />
              </div>
            ) : articles.length === 0 ? (
              <Empty description="No articles found" />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {articles.map((article: HelpArticleResponse, index: number) => (
                  <motion.div
                    key={article.id}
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
                      onClick={() => navigate(`/help/${article.slug}`)}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16 }}>
                        <div style={{ fontSize: 24, flexShrink: 0 }}>
                          {getIconComponentWithStyle(article.icon, { fontSize: 24, color: themeColors.foreground })}
                        </div>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 8, color: themeColors.foreground }}>
                            {article.title}
                          </h3>
                          <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 12 }}>
                            {article.excerpt}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 12, color: themeColors.mutedForeground }}>
                            <span>{article.category.name}</span>
                            <span>•</span>
                            <span><EyeOutlined /> {article.viewCount} views</span>
                          </div>
                        </div>
                        <RightOutlined style={{ color: themeColors.mutedForeground, flexShrink: 0 }} />
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
