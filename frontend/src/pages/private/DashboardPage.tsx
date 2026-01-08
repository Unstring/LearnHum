import { useMemo } from 'react';
import { Row, Col, Typography, Card, Progress, Button, Space } from 'antd';
import {
  BookOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  RiseOutlined,
  ArrowRightOutlined,
  PlayCircleOutlined,
  CheckCircleOutlined,
  FireOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';

const { Title, Text, Paragraph } = Typography;

const DashboardPage = () => {
  const { user } = useAuthStore();
  const { actualTheme } = useThemeStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Enrolled Courses',
      value: 5,
      icon: <BookOutlined />,
      color: '#3B82F6', // Blue
    },
    {
      title: 'Completed',
      value: 2,
      icon: <TrophyOutlined />,
      color: '#10B981', // Green
    },
    {
      title: 'Hours Learned',
      value: 48,
      icon: <ClockCircleOutlined />,
      color: '#F59E0B', // Yellow
    },
    {
      title: 'Progress',
      value: 65,
      suffix: '%',
      icon: <RiseOutlined />,
      color: '#EF4444', // Red
    },
  ];

  const continueLearning = [
    {
      title: 'React Advanced Patterns',
      progress: 45,
      lessons: '9 of 20 lessons',
      duration: '2h 30m left',
      color: '#3B82F6',
    },
    {
      title: 'Spring Boot Microservices',
      progress: 30,
      lessons: '8 of 25 lessons',
      duration: '5h 15m left',
      color: '#10B981',
    },
    {
      title: 'TypeScript Masterclass',
      progress: 80,
      lessons: '12 of 15 lessons',
      duration: '45m left',
      color: '#F59E0B',
    },
  ];

  const recentActivity = [
    {
      title: 'Completed: Introduction to React Hooks',
      time: '2 hours ago',
      type: 'completed',
    },
    {
      title: 'Started: Advanced TypeScript',
      time: '1 day ago',
      type: 'started',
    },
    {
      title: 'Earned Certificate: JavaScript Fundamentals',
      time: '3 days ago',
      type: 'certificate',
    },
  ];

  return (
    <div
      style={{
        background: themeColors.background,
        minHeight: '100vh',
        padding: '40px 32px',
      }}
    >
      <div style={{ width: '100%' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: 48 }}
        >
          <Title level={1} style={{ color: themeColors.foreground, marginBottom: 8, fontSize: 36, fontWeight: 800 }}>
            Welcome back, {user?.firstName}!
          </Title>
          <Paragraph style={{ color: themeColors.mutedForeground, fontSize: 16, margin: 0 }}>
            Continue your learning journey and achieve your goals.
          </Paragraph>
        </motion.div>

        {/* Stats Grid */}
        <Row gutter={[24, 24]} style={{ marginBottom: 48 }}>
          {stats.map((stat, index) => (
            <Col xs={24} sm={12} xl={6} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    borderColor: themeColors.border,
                    borderRadius: 16,
                    height: '100%',
                    border: `1px solid ${themeColors.border}`,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                      <Text style={{ 
                        color: themeColors.mutedForeground, 
                        fontSize: 13,
                        display: 'block',
                        marginBottom: 12,
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                      }}>
                        {stat.title}
                      </Text>
                      <div style={{ 
                        fontSize: 32, 
                        fontWeight: 800, 
                        color: themeColors.foreground,
                        lineHeight: 1,
                      }}>
                        {stat.value}{stat.suffix}
                      </div>
                    </div>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 14,
                        background: actualTheme === 'dark' 
                          ? `${stat.color}25` 
                          : `${stat.color}18`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 26,
                        color: stat.color,
                      }}
                    >
                      {stat.icon}
                    </div>
                  </div>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>

        <Row gutter={[24, 24]}>
          {/* Continue Learning */}
          <Col xs={24} xl={16}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card
                style={{
                  background: themeColors.card,
                  borderColor: themeColors.border,
                  borderRadius: 16,
                  border: `1px solid ${themeColors.border}`,
                }}
                styles={{ body: { padding: 28 } }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 28 }}>
                  <Title level={3} style={{ margin: 0, color: themeColors.foreground, fontSize: 22, fontWeight: 700 }}>
                    Continue Learning
                  </Title>
                  <Button
                    type="text"
                    icon={<ArrowRightOutlined />}
                    onClick={() => navigate('/my-enrollments')}
                    style={{ 
                      color: themeColors.foreground,
                      fontWeight: 500,
                    }}
                  >
                    View All
                  </Button>
                </div>

                <Space direction="vertical" size="large" style={{ width: '100%' }}>
                  {continueLearning.map((course, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      whileHover={{ x: 4 }}
                      style={{
                        padding: 24,
                        background: actualTheme === 'dark' ? '#141414' : '#FAFAFA',
                        borderRadius: 14,
                        border: `1px solid ${themeColors.border}`,
                        cursor: 'pointer',
                      }}
                      onClick={() => navigate('/my-enrollments')}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
                        <div style={{ flex: 1, marginRight: 16 }}>
                          <Title level={5} style={{ margin: 0, marginBottom: 12, color: themeColors.foreground, fontSize: 17, fontWeight: 600 }}>
                            {course.title}
                          </Title>
                          <Space size="large">
                            <Text style={{ color: themeColors.mutedForeground, fontSize: 13 }}>
                              <BookOutlined style={{ marginRight: 6 }} /> {course.lessons}
                            </Text>
                            <Text style={{ color: themeColors.mutedForeground, fontSize: 13 }}>
                              <ClockCircleOutlined style={{ marginRight: 6 }} /> {course.duration}
                            </Text>
                          </Space>
                        </div>
                        <Button
                          type="primary"
                          icon={<PlayCircleOutlined />}
                          size="large"
                          style={{ 
                            borderRadius: 10,
                            height: 44,
                            paddingLeft: 20,
                            paddingRight: 20,
                            fontWeight: 600,
                          }}
                        >
                          Continue
                        </Button>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                          <Text style={{ color: themeColors.mutedForeground, fontSize: 12, fontWeight: 500 }}>
                            Progress
                          </Text>
                          <Text style={{ color: course.color, fontWeight: 700, fontSize: 13 }}>
                            {course.progress}%
                          </Text>
                        </div>
                        <Progress
                          percent={course.progress}
                          strokeColor={course.color}
                          trailColor={actualTheme === 'dark' ? '#2A2A2A' : '#E5E5E5'}
                          showInfo={false}
                          size={['100%', 10]}
                          style={{ borderRadius: 5 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </Space>

                <Button
                  size="large"
                  icon={<BookOutlined />}
                  onClick={() => navigate('/courses')}
                  style={{
                    width: '100%',
                    marginTop: 28,
                    height: 52,
                    borderRadius: 10,
                    fontWeight: 600,
                    fontSize: 15,
                  }}
                >
                  Browse More Courses
                </Button>
              </Card>
            </motion.div>
          </Col>

          {/* Sidebar */}
          <Col xs={24} xl={8}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    borderColor: themeColors.border,
                    borderRadius: 16,
                    border: `1px solid ${themeColors.border}`,
                  }}
                  styles={{ body: { padding: 28 } }}
                >
                  <Title level={4} style={{ margin: 0, marginBottom: 24, color: themeColors.foreground, fontSize: 20, fontWeight: 700 }}>
                    This Week
                  </Title>
                  <Space direction="vertical" size={20} style={{ width: '100%' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: actualTheme === 'dark' ? '#3B82F625' : '#3B82F618',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#3B82F6',
                        }}>
                          <FireOutlined style={{ fontSize: 22 }} />
                        </div>
                        <div>
                          <Text style={{ color: themeColors.mutedForeground, fontSize: 12, display: 'block', marginBottom: 4, fontWeight: 500 }}>
                            Learning Streak
                          </Text>
                          <Text style={{ color: themeColors.foreground, fontSize: 22, fontWeight: 800 }}>
                            7 days
                          </Text>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: actualTheme === 'dark' ? '#10B98125' : '#10B98118',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#10B981',
                        }}>
                          <CheckCircleOutlined style={{ fontSize: 22 }} />
                        </div>
                        <div>
                          <Text style={{ color: themeColors.mutedForeground, fontSize: 12, display: 'block', marginBottom: 4, fontWeight: 500 }}>
                            Lessons Completed
                          </Text>
                          <Text style={{ color: themeColors.foreground, fontSize: 22, fontWeight: 800 }}>
                            12
                          </Text>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 48,
                          height: 48,
                          borderRadius: 12,
                          background: actualTheme === 'dark' ? '#F59E0B25' : '#F59E0B18',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#F59E0B',
                        }}>
                          <ClockCircleOutlined style={{ fontSize: 22 }} />
                        </div>
                        <div>
                          <Text style={{ color: themeColors.mutedForeground, fontSize: 12, display: 'block', marginBottom: 4, fontWeight: 500 }}>
                            Time Spent
                          </Text>
                          <Text style={{ color: themeColors.foreground, fontSize: 22, fontWeight: 800 }}>
                            8.5h
                          </Text>
                        </div>
                      </div>
                    </div>
                  </Space>
                </Card>
              </motion.div>

              {/* Recent Activity */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    borderColor: themeColors.border,
                    borderRadius: 16,
                    border: `1px solid ${themeColors.border}`,
                  }}
                  styles={{ body: { padding: 28 } }}
                >
                  <Title level={4} style={{ margin: 0, marginBottom: 24, color: themeColors.foreground, fontSize: 20, fontWeight: 700 }}>
                    Recent Activity
                  </Title>
                  <Space direction="vertical" size={16} style={{ width: '100%' }}>
                    {recentActivity.map((activity, index) => (
                      <div
                        key={index}
                        style={{
                          padding: 18,
                          background: actualTheme === 'dark' ? '#141414' : '#FAFAFA',
                          borderRadius: 12,
                          border: `1px solid ${themeColors.border}`,
                        }}
                      >
                        <Text style={{ color: themeColors.foreground, fontSize: 14, fontWeight: 500, display: 'block', marginBottom: 6 }}>
                          {activity.title}
                        </Text>
                        <Text style={{ color: themeColors.mutedForeground, fontSize: 12 }}>
                          {activity.time}
                        </Text>
                      </div>
                    ))}
                  </Space>
                </Card>
              </motion.div>
            </Space>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default DashboardPage;
