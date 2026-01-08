import { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Card,
  Typography,
  Button,
  Space,
  Tag,
  Divider,
  List,
  Collapse,
  Row,
  Col,
  Spin,
  message,
  Avatar,
  Progress,
} from 'antd';
import {
  PlayCircleOutlined,
  ClockCircleOutlined,
  UserOutlined,
  StarFilled,
  CheckCircleOutlined,
  BookOutlined,
  ArrowLeftOutlined,
  TrophyOutlined,
  GlobalOutlined,
  TeamOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  DownloadOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { coursesApi } from '../../api/courses';
import { useEnroll } from '../../hooks/useEnrollments';
import { useAuthStore } from '../../store/authStore';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { Title, Text, Paragraph } = Typography;
const { Panel } = Collapse;

export default function CourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const { data, isLoading } = useQuery({
    queryKey: ['course', slug],
    queryFn: () => coursesApi.fetchBySlug(slug!),
    enabled: !!slug,
  });

  const enrollMutation = useEnroll();

  const course = data?.data;

  const handleEnroll = () => {
    if (!isAuthenticated) {
      message.info('Please login to enroll');
      navigate('/login');
      return;
    }

    if (course) {
      enrollMutation.mutate(course.id, {
        onSuccess: () => {
          message.success('Successfully enrolled!');
          navigate(`/learn/${slug}`);
        },
      });
    }
  };

  const totalLessons = course?.sections.reduce((acc, s) => acc + s.lessons.length, 0) || 0;
  const hours = Math.floor((course?.durationMinutes || 0) / 60);
  const minutes = (course?.durationMinutes || 0) % 60;

  if (isLoading) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: 100,
          background: themeColors.background,
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  if (!course) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: 100,
          background: themeColors.background,
          minHeight: 'calc(100vh - 64px)',
        }}
      >
        <Title level={3} style={{ color: themeColors.foreground }}>
          Course not found
        </Title>
        <Button onClick={() => navigate('/courses')}>Back to Courses</Button>
      </div>
    );
  }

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
        <div style={{ maxWidth: 1400, margin: '0 auto' }}>
          <Button
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate('/courses')}
            style={{ marginBottom: 24 }}
            size="large"
          >
            Back to Courses
          </Button>

          <Row gutter={[48, 32]}>
            <Col xs={24} lg={16}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Space style={{ marginBottom: 16 }} wrap>
                  <Tag color="blue" style={{ fontSize: 14, padding: '4px 12px' }}>
                    {course.level}
                  </Tag>
                  {course.category && (
                    <Tag color="green" style={{ fontSize: 14, padding: '4px 12px' }}>
                      {course.category.name}
                    </Tag>
                  )}
                  <Tag color="purple" style={{ fontSize: 14, padding: '4px 12px' }}>
                    <GlobalOutlined /> {course.language}
                  </Tag>
                  {course.featured && (
                    <Tag color="gold" style={{ fontSize: 14, padding: '4px 12px' }}>
                      <TrophyOutlined /> Featured
                    </Tag>
                  )}
                </Space>

                <Title level={1} style={{ marginBottom: 16, color: themeColors.foreground, fontSize: 42 }}>
                  {course.title}
                </Title>

                <Paragraph
                  style={{
                    fontSize: 18,
                    color: themeColors.mutedForeground,
                    marginBottom: 24,
                    lineHeight: 1.6,
                  }}
                >
                  {course.shortDescription}
                </Paragraph>

                <Space size="large" wrap>
                  <Space>
                    <StarFilled style={{ color: '#faad14', fontSize: 18 }} />
                    <Text strong style={{ color: themeColors.foreground, fontSize: 16 }}>
                      {course.averageRating?.toFixed(1) || 'N/A'}
                    </Text>
                    <Text style={{ color: themeColors.mutedForeground }}>
                      ({course.totalRatings || 0} ratings)
                    </Text>
                  </Space>
                  <Space>
                    <TeamOutlined style={{ color: themeColors.mutedForeground, fontSize: 18 }} />
                    <Text style={{ color: themeColors.foreground, fontSize: 16 }}>
                      {course.totalEnrollments} students
                    </Text>
                  </Space>
                  <Space>
                    <ClockCircleOutlined style={{ color: themeColors.mutedForeground, fontSize: 18 }} />
                    <Text style={{ color: themeColors.foreground, fontSize: 16 }}>
                      {hours}h {minutes}m
                    </Text>
                  </Space>
                </Space>

                <Divider style={{ borderColor: themeColors.border }} />

                {/* Instructor */}
                <Space size="middle">
                  <Avatar
                    size={56}
                    src={course.instructor.profileImageUrl}
                    icon={<UserOutlined />}
                    style={{ background: themeColors.primary }}
                  />
                  <div>
                    <Text style={{ color: themeColors.mutedForeground, display: 'block', fontSize: 14 }}>
                      Created by
                    </Text>
                    <Text strong style={{ color: themeColors.foreground, fontSize: 18 }}>
                      {course.instructor.firstName} {course.instructor.lastName}
                    </Text>
                  </div>
                </Space>
              </motion.div>
            </Col>

            <Col xs={24} lg={8}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                {/* Preview Card */}
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 0 } }}
                >
                  <div
                    style={{
                      height: 200,
                      background: course.thumbnailUrl
                        ? `url(${course.thumbnailUrl}) center/cover`
                        : themeColors.muted,
                      borderRadius: '12px 12px 0 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {!course.thumbnailUrl && (
                      <BookOutlined style={{ fontSize: 60, color: themeColors.mutedForeground }} />
                    )}
                  </div>
                  <div style={{ padding: 24 }}>
                    <div style={{ textAlign: 'center', marginBottom: 24 }}>
                      {course.pricingType === 'FREE' ? (
                        <Title level={2} style={{ color: '#52c41a', marginBottom: 0 }}>
                          Free
                        </Title>
                      ) : (
                        <>
                          {course.discountPrice && (
                            <Text
                              delete
                              style={{ fontSize: 20, color: themeColors.mutedForeground, display: 'block' }}
                            >
                              ${course.price}
                            </Text>
                          )}
                          <Title level={2} style={{ marginBottom: 0, color: themeColors.foreground }}>
                            ${course.discountPrice || course.price}
                          </Title>
                          {course.discountPrice && course.price && (
                            <Tag color="red" style={{ marginTop: 8 }}>
                              {Math.round(((course.price - course.discountPrice) / course.price) * 100)}% OFF
                            </Tag>
                          )}
                        </>
                      )}
                    </div>

                    <Button
                      type="primary"
                      size="large"
                      block
                      icon={<PlayCircleOutlined />}
                      onClick={handleEnroll}
                      style={{ height: 48, fontSize: 16, fontWeight: 600, marginBottom: 16 }}
                    >
                      Enroll Now
                    </Button>

                    <Text
                      style={{
                        display: 'block',
                        textAlign: 'center',
                        color: themeColors.mutedForeground,
                        fontSize: 12,
                      }}
                    >
                      30-Day Money-Back Guarantee
                    </Text>
                  </div>
                </Card>
              </motion.div>
            </Col>
          </Row>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '60px 24px' }}>
        <Row gutter={[48, 32]}>
          <Col xs={24} lg={16}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              {/* What you'll learn */}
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
                  <Title level={3} style={{ color: themeColors.foreground, marginBottom: 24 }}>
                    What you'll learn
                  </Title>
                  <Row gutter={[16, 16]}>
                    {course.objectives.map((item: string, index: number) => (
                      <Col xs={24} sm={12} key={index}>
                        <Space align="start">
                          <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 18, marginTop: 4 }} />
                          <Text style={{ color: themeColors.foreground, fontSize: 15 }}>{item}</Text>
                        </Space>
                      </Col>
                    ))}
                  </Row>
                </Card>
              </motion.div>

              {/* Course Content */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <div style={{ marginBottom: 24 }}>
                    <Title level={3} style={{ color: themeColors.foreground, marginBottom: 8 }}>
                      Course Content
                    </Title>
                    <Text style={{ color: themeColors.mutedForeground }}>
                      {course.sections.length} sections • {totalLessons} lectures • {hours}h {minutes}m total
                      length
                    </Text>
                  </div>
                  <Collapse
                    style={{ background: themeColors.background, border: `1px solid ${themeColors.border}` }}
                    expandIconPosition="end"
                  >
                    {course.sections.map((section, index) => (
                      <Panel
                        header={
                          <div>
                            <Text strong style={{ color: themeColors.foreground, fontSize: 16 }}>
                              Section {index + 1}: {section.title}
                            </Text>
                            <div style={{ marginTop: 4 }}>
                              <Text style={{ color: themeColors.mutedForeground, fontSize: 14 }}>
                                {section.lessons.length} lectures •{' '}
                                {section.lessons.reduce((acc, l) => acc + (l.durationMinutes || 0), 0)} min
                              </Text>
                            </div>
                          </div>
                        }
                        key={section.id}
                        style={{ background: themeColors.card, borderColor: themeColors.border }}
                      >
                        {section.description && (
                          <Paragraph style={{ color: themeColors.mutedForeground, marginBottom: 16 }}>
                            {section.description}
                          </Paragraph>
                        )}
                        <List
                          dataSource={section.lessons}
                          renderItem={(lesson) => (
                            <List.Item
                              style={{
                                border: 'none',
                                padding: '12px 0',
                                borderBottom: `1px solid ${themeColors.border}`,
                              }}
                            >
                              <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                                <Space>
                                  <PlayCircleOutlined style={{ color: themeColors.mutedForeground }} />
                                  <Text style={{ color: themeColors.foreground }}>{lesson.title}</Text>
                                  {lesson.previewable && (
                                    <Tag color="blue" style={{ marginLeft: 8 }}>
                                      Preview
                                    </Tag>
                                  )}
                                </Space>
                                {lesson.durationMinutes && (
                                  <Text style={{ color: themeColors.mutedForeground }}>
                                    {lesson.durationMinutes} min
                                  </Text>
                                )}
                              </Space>
                            </List.Item>
                          )}
                        />
                      </Panel>
                    ))}
                  </Collapse>
                </Card>
              </motion.div>

              {/* Requirements */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <Title level={3} style={{ color: themeColors.foreground, marginBottom: 24 }}>
                    Requirements
                  </Title>
                  <List
                    dataSource={course.requirements}
                    renderItem={(item: string) => (
                      <List.Item style={{ border: 'none', padding: '8px 0' }}>
                        <Space align="start">
                          <BookOutlined style={{ marginTop: 4, color: themeColors.mutedForeground }} />
                          <Text style={{ color: themeColors.foreground }}>{item}</Text>
                        </Space>
                      </List.Item>
                    )}
                  />
                </Card>
              </motion.div>

              {/* Description */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <Title level={3} style={{ color: themeColors.foreground, marginBottom: 24 }}>
                    Description
                  </Title>
                  <Paragraph
                    style={{
                      fontSize: 16,
                      color: themeColors.foreground,
                      lineHeight: 1.8,
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {course.description}
                  </Paragraph>
                </Card>
              </motion.div>

              {/* Instructor */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 32 } }}
                >
                  <Title level={3} style={{ color: themeColors.foreground, marginBottom: 24 }}>
                    Instructor
                  </Title>
                  <Space size="large" align="start">
                    <Avatar
                      size={100}
                      src={course.instructor.profileImageUrl}
                      icon={<UserOutlined />}
                      style={{ background: themeColors.primary }}
                    />
                    <div style={{ flex: 1 }}>
                      <Title level={4} style={{ marginBottom: 8, color: themeColors.foreground }}>
                        {course.instructor.firstName} {course.instructor.lastName}
                      </Title>
                      {course.instructor.bio && (
                        <Paragraph
                          style={{
                            color: themeColors.mutedForeground,
                            marginBottom: 0,
                            fontSize: 15,
                            lineHeight: 1.6,
                          }}
                        >
                          {course.instructor.bio}
                        </Paragraph>
                      )}
                    </div>
                  </Space>
                </Card>
              </motion.div>
            </Space>
          </Col>

          <Col xs={24} lg={8}>
            <div style={{ position: 'sticky', top: 80 }}>
              {/* This course includes */}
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
                  <Title level={4} style={{ color: themeColors.foreground, marginBottom: 20 }}>
                    This course includes:
                  </Title>
                  <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                    <Space>
                      <VideoCameraOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>
                        {hours}h {minutes}m on-demand video
                      </Text>
                    </Space>
                    <Space>
                      <FileTextOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>{course.sections.length} sections</Text>
                    </Space>
                    <Space>
                      <PlayCircleOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>{totalLessons} lectures</Text>
                    </Space>
                    <Space>
                      <DownloadOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>Downloadable resources</Text>
                    </Space>
                    <Space>
                      <GlobalOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>Access on mobile and desktop</Text>
                    </Space>
                    <Space>
                      <TrophyOutlined style={{ fontSize: 18, color: themeColors.mutedForeground }} />
                      <Text style={{ color: themeColors.foreground }}>Certificate of completion</Text>
                    </Space>
                  </Space>
                </Card>
              </motion.div>

              {/* Student Stats */}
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
                  <Title level={4} style={{ color: themeColors.foreground, marginBottom: 20 }}>
                    Student Feedback
                  </Title>
                  <Space direction="vertical" size="large" style={{ width: '100%' }}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 48, fontWeight: 700, color: themeColors.foreground }}>
                        {course.averageRating?.toFixed(1) || 'N/A'}
                      </div>
                      <div style={{ marginTop: 8 }}>
                        <StarFilled style={{ color: '#faad14', fontSize: 20 }} />
                        <StarFilled style={{ color: '#faad14', fontSize: 20, marginLeft: 4 }} />
                        <StarFilled style={{ color: '#faad14', fontSize: 20, marginLeft: 4 }} />
                        <StarFilled style={{ color: '#faad14', fontSize: 20, marginLeft: 4 }} />
                        <StarFilled style={{ color: '#faad14', fontSize: 20, marginLeft: 4 }} />
                      </div>
                      <Text style={{ color: themeColors.mutedForeground, display: 'block', marginTop: 8 }}>
                        {course.totalRatings} ratings
                      </Text>
                    </div>
                    <Divider style={{ margin: 0, borderColor: themeColors.border }} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <Progress
                          percent={85}
                          showInfo={false}
                          strokeColor="#faad14"
                          style={{ flex: 1, marginRight: 12 }}
                        />
                        <Text style={{ color: themeColors.mutedForeground }}>5 ★</Text>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <Progress
                          percent={10}
                          showInfo={false}
                          strokeColor="#faad14"
                          style={{ flex: 1, marginRight: 12 }}
                        />
                        <Text style={{ color: themeColors.mutedForeground }}>4 ★</Text>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <Progress
                          percent={3}
                          showInfo={false}
                          strokeColor="#faad14"
                          style={{ flex: 1, marginRight: 12 }}
                        />
                        <Text style={{ color: themeColors.mutedForeground }}>3 ★</Text>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', marginBottom: 8 }}>
                        <Progress
                          percent={1}
                          showInfo={false}
                          strokeColor="#faad14"
                          style={{ flex: 1, marginRight: 12 }}
                        />
                        <Text style={{ color: themeColors.mutedForeground }}>2 ★</Text>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <Progress
                          percent={1}
                          showInfo={false}
                          strokeColor="#faad14"
                          style={{ flex: 1, marginRight: 12 }}
                        />
                        <Text style={{ color: themeColors.mutedForeground }}>1 ★</Text>
                      </div>
                    </div>
                  </Space>
                </Card>
              </motion.div>
            </div>
          </Col>
        </Row>
      </div>
    </div>
  );
}
