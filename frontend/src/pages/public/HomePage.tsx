import { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button, Row, Col, Card, Tag, Spin, Statistic } from 'antd';
import { 
  RocketOutlined, BookOutlined, TeamOutlined, 
  TrophyOutlined, ArrowRightOutlined, CheckCircleOutlined,
  StarFilled, PlayCircleOutlined, ClockCircleOutlined,
  CalendarOutlined, SafetyOutlined, HeartOutlined,
  EyeOutlined, BulbOutlined, GlobalOutlined
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { homeApi } from '../../api/home';

export default function HomePage() {
  const navigate = useNavigate();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data: homeData, isLoading } = useQuery({
    queryKey: ['home-page-data'],
    queryFn: () => homeApi.getHomePageData(),
  });

  const home = homeData?.data;

  const features = [
    {
      icon: <BookOutlined style={{ fontSize: 32 }} />,
      title: 'Expert-Led Courses',
      description: 'Learn from industry professionals with real-world experience and proven track records.',
    },
    {
      icon: <TeamOutlined style={{ fontSize: 32 }} />,
      title: 'Community Learning',
      description: 'Join thousands of learners worldwide and grow together through collaboration.',
    },
    {
      icon: <TrophyOutlined style={{ fontSize: 32 }} />,
      title: 'Recognized Certificates',
      description: 'Earn certificates that showcase your skills and boost your career prospects.',
    },
    {
      icon: <RocketOutlined style={{ fontSize: 32 }} />,
      title: 'Career Advancement',
      description: 'Gain in-demand skills that help you advance in your current role or switch careers.',
    },
  ];

  const benefits = [
    'Lifetime access to course materials',
    'Learn at your own pace, anytime, anywhere',
    'Certificate of completion',
    'Direct instructor support',
    'Money-back guarantee',
    'Mobile and desktop access',
  ];

  return (
    <div style={{ background: themeColors.background }}>
      {/* Hero Section */}
      <section
        style={{
          minHeight: '85vh',
          display: 'flex',
          alignItems: 'center',
          background: themeColors.background,
          padding: '80px 24px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '10%',
            right: '5%',
            width: 400,
            height: 400,
            background: `linear-gradient(135deg, ${themeColors.primary}20, ${themeColors.primary}05)`,
            borderRadius: '50%',
            filter: 'blur(80px)',
            zIndex: 0,
          }}
        />
        
        <div style={{ maxWidth: 1400, margin: '0 auto', width: '100%', position: 'relative', zIndex: 1 }}>
          <Row gutter={[64, 48]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1
                  style={{
                    fontSize: 64,
                    fontWeight: 900,
                    lineHeight: 1.1,
                    marginBottom: 24,
                    color: themeColors.foreground,
                  }}
                >
                  Transform Your Career with{' '}
                  <span style={{ color: themeColors.primary }}>Expert-Led</span> Courses
                </h1>
                <p
                  style={{
                    fontSize: 20,
                    lineHeight: 1.6,
                    marginBottom: 40,
                    color: themeColors.mutedForeground,
                  }}
                >
                  Join thousands of learners mastering in-demand skills through our comprehensive online courses. Learn from industry experts and advance your career today.
                </p>
                <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                  <Button
                    type="primary"
                    size="large"
                    icon={<RocketOutlined />}
                    onClick={() => navigate('/courses')}
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: 18,
                      fontWeight: 600,
                    }}
                  >
                    Explore Courses
                  </Button>
                  <Button
                    size="large"
                    icon={<PlayCircleOutlined />}
                    onClick={() => navigate('/about')}
                    style={{
                      height: 56,
                      padding: '0 40px',
                      fontSize: 18,
                      fontWeight: 600,
                    }}
                  >
                    Watch Demo
                  </Button>
                </div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 16,
                }}
              >
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 16,
                    }}
                    styles={{ body: { padding: 24 } }}
                  >
                    <div style={{ color: themeColors.primary, marginBottom: 12 }}>
                      {feature.icon}
                    </div>
                    <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: themeColors.foreground }}>
                      {feature.title}
                    </h3>
                    <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 0 }}>
                      {feature.description}
                    </p>
                  </Card>
                ))}
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* Statistics Section */}
      {home?.statistics && (
        <section style={{ padding: '60px 24px', background: themeColors.muted }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <Row gutter={[32, 32]}>
              <Col xs={12} sm={6}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  style={{ textAlign: 'center' }}
                >
                  <Statistic
                    value={home.statistics.totalCourses}
                    suffix="+"
                    valueStyle={{ color: themeColors.primary, fontSize: 48, fontWeight: 800 }}
                  />
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginTop: 8 }}>
                    Quality Courses
                  </p>
                </motion.div>
              </Col>
              <Col xs={12} sm={6}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  style={{ textAlign: 'center' }}
                >
                  <Statistic
                    value={home.statistics.totalStudents}
                    suffix="+"
                    valueStyle={{ color: themeColors.primary, fontSize: 48, fontWeight: 800 }}
                  />
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginTop: 8 }}>
                    Active Students
                  </p>
                </motion.div>
              </Col>
              <Col xs={12} sm={6}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  style={{ textAlign: 'center' }}
                >
                  <Statistic
                    value={home.statistics.totalInstructors}
                    suffix="+"
                    valueStyle={{ color: themeColors.primary, fontSize: 48, fontWeight: 800 }}
                  />
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginTop: 8 }}>
                    Expert Instructors
                  </p>
                </motion.div>
              </Col>
              <Col xs={12} sm={6}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  style={{ textAlign: 'center' }}
                >
                  <Statistic
                    value={home.statistics.totalCategories}
                    suffix="+"
                    valueStyle={{ color: themeColors.primary, fontSize: 48, fontWeight: 800 }}
                  />
                  <p style={{ fontSize: 16, color: themeColors.mutedForeground, marginTop: 8 }}>
                    Categories
                  </p>
                </motion.div>
              </Col>
            </Row>
          </div>
        </section>
      )}

      {/* Featured Courses Section */}
      {home?.featuredCourses && home.featuredCourses.length > 0 && (
        <section style={{ padding: '80px 24px', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 60 }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
              >
                Featured Courses
              </motion.h2>
              <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
                Start learning with our most popular courses taught by industry experts
              </p>
            </div>

            <Row gutter={[24, 24]}>
              {home.featuredCourses.slice(0, 6).map((course: any, index: number) => (
                <Col xs={24} sm={12} lg={8} key={course.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card
                      hoverable
                      cover={
                        <div
                          style={{
                            height: 200,
                            background: course.thumbnailUrl
                              ? `url(${course.thumbnailUrl}) center/cover`
                              : `linear-gradient(135deg, ${themeColors.primary}40, ${themeColors.primary}80)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          {!course.thumbnailUrl && (
                            <BookOutlined style={{ fontSize: 64, color: '#fff' }} />
                          )}
                        </div>
                      }
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        height: '100%',
                      }}
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      <div style={{ marginBottom: 12 }}>
                        <Tag color="blue">{course.level}</Tag>
                        {course.isFeatured && <Tag color="gold">Featured</Tag>}
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                        {course.title}
                      </h3>
                      <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16 }}>
                        {course.description?.substring(0, 100)}...
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${themeColors.border}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <StarFilled style={{ color: '#faad14' }} />
                          <span style={{ fontWeight: 600, color: themeColors.foreground }}>
                            {course.averageRating?.toFixed(1) || '5.0'}
                          </span>
                        </div>
                        <span style={{ fontSize: 20, fontWeight: 700, color: themeColors.primary }}>
                          ${course.price}
                        </span>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>

            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Button
                type="primary"
                size="large"
                icon={<ArrowRightOutlined />}
                onClick={() => navigate('/courses')}
                style={{ height: 48, padding: '0 32px', fontSize: 16 }}
              >
                View All Courses
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Latest Blog Posts Section */}
      {home?.latestBlogPosts && home.latestBlogPosts.length > 0 && (
        <section style={{ padding: '80px 24px', background: themeColors.muted }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 60 }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
              >
                Latest from Our Blog
              </motion.h2>
              <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
                Insights, tutorials, and stories from the world of online learning
              </p>
            </div>

            <Row gutter={[24, 24]}>
              {home.latestBlogPosts.map((post: any, index: number) => (
                <Col xs={24} md={8} key={post.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card
                      hoverable
                      cover={
                        <div
                          style={{
                            height: 200,
                            background: post.featuredImageUrl
                              ? `url(${post.featuredImageUrl}) center/cover`
                              : themeColors.muted,
                          }}
                        />
                      }
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        height: '100%',
                      }}
                      onClick={() => navigate(`/blog/${post.slug}`)}
                    >
                      <div style={{ marginBottom: 12 }}>
                        {post.tags.slice(0, 2).map((tag: string) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 12, color: themeColors.foreground }}>
                        {post.title}
                      </h3>
                      <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16 }}>
                        {post.excerpt}
                      </p>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: themeColors.mutedForeground }}>
                        <span><ClockCircleOutlined /> {post.readingTimeMinutes} min</span>
                        <span><EyeOutlined /> {post.viewCount}</span>
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>

            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Button
                type="primary"
                size="large"
                icon={<ArrowRightOutlined />}
                onClick={() => navigate('/blog')}
                style={{ height: 48, padding: '0 32px', fontSize: 16 }}
              >
                Read More Articles
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Latest Press Releases Section */}
      {home?.latestPressReleases && home.latestPressReleases.length > 0 && (
        <section style={{ padding: '80px 24px', background: themeColors.background }}>
          <div style={{ maxWidth: 1400, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 60 }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: themeColors.foreground }}
              >
                Latest News
              </motion.h2>
              <p style={{ fontSize: 18, color: themeColors.mutedForeground, maxWidth: 600, margin: '0 auto' }}>
                Stay updated with our latest announcements and company news
              </p>
            </div>

            <Row gutter={[24, 24]}>
              {home.latestPressReleases.map((release: any, index: number) => (
                <Col xs={24} md={8} key={release.id}>
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                  >
                    <Card
                      hoverable
                      cover={
                        <div
                          style={{
                            height: 200,
                            background: release.featuredImageUrl
                              ? `url(${release.featuredImageUrl}) center/cover`
                              : themeColors.muted,
                          }}
                        />
                      }
                      style={{
                        background: themeColors.card,
                        border: `1px solid ${themeColors.border}`,
                        borderRadius: 12,
                        height: '100%',
                      }}
                      onClick={() => navigate(`/press/${release.slug}`)}
                    >
                      <Tag color="blue">{release.category.replace(/_/g, ' ')}</Tag>
                      <h3 style={{ fontSize: 18, fontWeight: 700, marginTop: 12, marginBottom: 12, color: themeColors.foreground }}>
                        {release.title}
                      </h3>
                      <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 16 }}>
                        {release.excerpt}
                      </p>
                      <div style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                        <CalendarOutlined /> {new Date(release.releaseDate).toLocaleDateString()}
                      </div>
                    </Card>
                  </motion.div>
                </Col>
              ))}
            </Row>

            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <Button
                type="primary"
                size="large"
                icon={<ArrowRightOutlined />}
                onClick={() => navigate('/press')}
                style={{ height: 48, padding: '0 32px', fontSize: 16 }}
              >
                View All News
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* Benefits Section */}
      <section style={{ padding: '80px 24px', background: themeColors.muted }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Row gutter={[64, 48]} align="middle">
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 24, color: themeColors.foreground }}>
                  Why Choose LearnHub?
                </h2>
                <p style={{ fontSize: 18, color: themeColors.mutedForeground, marginBottom: 32 }}>
                  We're committed to providing the best online learning experience with features designed for your success.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      style={{ display: 'flex', alignItems: 'center', gap: 12 }}
                    >
                      <CheckCircleOutlined style={{ fontSize: 24, color: themeColors.primary }} />
                      <span style={{ fontSize: 16, color: themeColors.foreground }}>{benefit}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </Col>
            <Col xs={24} lg={12}>
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, 1fr)',
                  gap: 16,
                }}
              >
                <Card style={{ background: themeColors.card, border: `1px solid ${themeColors.border}`, borderRadius: 12 }} styles={{ body: { padding: 24, textAlign: 'center' } }}>
                  <SafetyOutlined style={{ fontSize: 48, color: themeColors.primary, marginBottom: 16 }} />
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: themeColors.foreground }}>Secure Platform</h3>
                  <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 0 }}>Your data is safe with us</p>
                </Card>
                <Card style={{ background: themeColors.card, border: `1px solid ${themeColors.border}`, borderRadius: 12 }} styles={{ body: { padding: 24, textAlign: 'center' } }}>
                  <HeartOutlined style={{ fontSize: 48, color: themeColors.primary, marginBottom: 16 }} />
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: themeColors.foreground }}>Student First</h3>
                  <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 0 }}>Your success is our priority</p>
                </Card>
                <Card style={{ background: themeColors.card, border: `1px solid ${themeColors.border}`, borderRadius: 12 }} styles={{ body: { padding: 24, textAlign: 'center' } }}>
                  <BulbOutlined style={{ fontSize: 48, color: themeColors.primary, marginBottom: 16 }} />
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: themeColors.foreground }}>Expert Content</h3>
                  <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 0 }}>Learn from the best</p>
                </Card>
                <Card style={{ background: themeColors.card, border: `1px solid ${themeColors.border}`, borderRadius: 12 }} styles={{ body: { padding: 24, textAlign: 'center' } }}>
                  <GlobalOutlined style={{ fontSize: 48, color: themeColors.primary, marginBottom: 16 }} />
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: themeColors.foreground }}>Global Community</h3>
                  <p style={{ fontSize: 14, color: themeColors.mutedForeground, marginBottom: 0 }}>Connect worldwide</p>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 24px', background: themeColors.background }}>
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              background: `linear-gradient(135deg, ${themeColors.primary}, ${themeColors.primary}CC)`,
              borderRadius: 24,
              padding: '60px 40px',
              textAlign: 'center',
            }}
          >
            <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 16, color: '#fff' }}>
              Ready to Start Learning?
            </h2>
            <p style={{ fontSize: 18, marginBottom: 32, color: '#fff', opacity: 0.9 }}>
              Join thousands of students already learning on LearnHub
            </p>
            <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                size="large"
                onClick={() => navigate('/register')}
                style={{
                  height: 56,
                  padding: '0 40px',
                  fontSize: 18,
                  fontWeight: 600,
                  background: '#fff',
                  color: themeColors.primary,
                  border: 'none',
                }}
              >
                Get Started Free
              </Button>
              <Button
                size="large"
                onClick={() => navigate('/courses')}
                style={{
                  height: 56,
                  padding: '0 40px',
                  fontSize: 18,
                  fontWeight: 600,
                  background: 'transparent',
                  color: '#fff',
                  border: '2px solid #fff',
                }}
              >
                Browse Courses
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {isLoading && (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin size="large" />
        </div>
      )}
    </div>
  );
}
