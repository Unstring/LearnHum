import { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Layout,
  Card,
  Typography,
  Button,
  Space,
  Progress,
  Divider,
  Spin,
  Checkbox,
  message,
  Tag,
} from 'antd';
import {
  PlayCircleOutlined,
  CheckCircleOutlined,
  ArrowLeftOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BookOutlined,
  ClockCircleOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { motion } from 'framer-motion';
import { coursesApi } from '../../api/courses';
import { getThemeColors } from '../../theme/colors';
import { useThemeStore } from '../../store/themeStore';
import { useLayoutStore } from '../../store/layoutStore';

const { Sider, Content } = Layout;
const { Title, Text, Paragraph } = Typography;

export default function CourseLearnPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { actualTheme } = useThemeStore();
  const { isFullWidth } = useLayoutStore();
  const themeColors = useMemo(() => getThemeColors(actualTheme), [actualTheme]);

  const [collapsed, setCollapsed] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState<any>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(new Set());

  // Fetch course data
  const { data, isLoading } = useQuery({
    queryKey: ['course-learn', slug],
    queryFn: () => coursesApi.fetchBySlug(slug!),
    enabled: !!slug,
  });

  const course = data?.data;

  // Auto-select first lesson
  useMemo(() => {
    if (course && !selectedLesson && course.sections.length > 0) {
      const firstSection = course.sections[0];
      if (firstSection.lessons.length > 0) {
        setSelectedLesson(firstSection.lessons[0]);
      }
    }
  }, [course, selectedLesson]);

  // Mark lesson as complete mutation
  const markCompleteMutation = useMutation({
    mutationFn: async () => {
      // This would call your enrollment progress endpoint
      // For now, we'll just update local state
      return Promise.resolve();
    },
    onSuccess: () => {
      message.success('Lesson marked as complete!');
      queryClient.invalidateQueries({ queryKey: ['course-learn', slug] });
    },
  });

  const handleLessonComplete = (lessonId: string, completed: boolean) => {
    if (completed) {
      setCompletedLessons((prev) => new Set([...prev, lessonId]));
      markCompleteMutation.mutate();
    } else {
      setCompletedLessons((prev) => {
        const newSet = new Set(prev);
        newSet.delete(lessonId);
        return newSet;
      });
    }
  };

  const totalLessons = course?.sections.reduce((acc, s) => acc + s.lessons.length, 0) || 0;
  const completedCount = completedLessons.size;
  const progressPercentage = totalLessons > 0 ? (completedCount / totalLessons) * 100 : 0;

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: themeColors.background,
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
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '100vh',
          background: themeColors.background,
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <Title level={3} style={{ color: themeColors.foreground }}>
            Course not found
          </Title>
          <Button onClick={() => navigate('/my-enrollments')}>Back to My Courses</Button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: themeColors.background }}>
      {/* Container with max-width */}
      <div
        style={{
          maxWidth: isFullWidth ? '100%' : 1400,
          margin: '0 auto',
          width: '100%',
        }}
      >
        <Layout style={{ minHeight: 'calc(100vh - 64px)', background: themeColors.background }}>
          {/* Sidebar with curriculum */}
          <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
            width={350}
            collapsedWidth={0}
            trigger={null}
            style={{
              background: themeColors.card,
              borderRight: `1px solid ${themeColors.border}`,
              overflow: 'auto',
              height: 'calc(100vh - 64px)',
              position: 'sticky',
              top: 64,
              left: 0,
            }}
          >
        <div style={{ padding: '20px' }}>
          {/* Course Header */}
          <div style={{ marginBottom: 20 }}>
            <Button
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate(`/courses/${slug}`)}
              style={{ marginBottom: 16 }}
              block
            >
              Back to Course
            </Button>
            <Title level={4} style={{ color: themeColors.foreground, marginBottom: 8 }}>
              {course.title}
            </Title>
            <Progress
              percent={Math.round(progressPercentage)}
              strokeColor={themeColors.primary}
              style={{ marginBottom: 8 }}
            />
            <Text style={{ color: themeColors.mutedForeground, fontSize: 12 }}>
              {completedCount} of {totalLessons} lessons completed
            </Text>
          </div>

          <Divider style={{ borderColor: themeColors.border }} />

          {/* Curriculum */}
          <div>
            {course.sections.map((section, sectionIndex) => (
              <div key={section.id} style={{ marginBottom: 16 }}>
                <Text
                  strong
                  style={{
                    color: themeColors.foreground,
                    display: 'block',
                    marginBottom: 8,
                    fontSize: 14,
                  }}
                >
                  Section {sectionIndex + 1}: {section.title}
                </Text>
                <div>
                  {section.lessons.map((lesson) => {
                    const isCompleted = completedLessons.has(lesson.id);
                    const isSelected = selectedLesson?.id === lesson.id;

                    return (
                      <div
                        key={lesson.id}
                        onClick={() => setSelectedLesson(lesson)}
                        style={{
                          padding: '12px',
                          marginBottom: 4,
                          background: isSelected ? themeColors.muted : 'transparent',
                          borderRadius: 6,
                          cursor: 'pointer',
                          border: `1px solid ${isSelected ? themeColors.border : 'transparent'}`,
                          transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = themeColors.muted;
                          }
                        }}
                        onMouseLeave={(e) => {
                          if (!isSelected) {
                            e.currentTarget.style.background = 'transparent';
                          }
                        }}
                      >
                        <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                          <Space size="small">
                            {isCompleted ? (
                              <CheckCircleOutlined style={{ color: '#52c41a', fontSize: 16 }} />
                            ) : (
                              <PlayCircleOutlined
                                style={{ color: themeColors.mutedForeground, fontSize: 16 }}
                              />
                            )}
                            <Text
                              style={{
                                color: isSelected ? themeColors.foreground : themeColors.mutedForeground,
                                fontSize: 13,
                              }}
                            >
                              {lesson.title}
                            </Text>
                          </Space>
                          {lesson.durationMinutes && (
                            <Text style={{ color: themeColors.mutedForeground, fontSize: 12 }}>
                              {lesson.durationMinutes}m
                            </Text>
                          )}
                        </Space>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Sider>

          {/* Main content area */}
          <Content style={{ padding: 0 }}>
            {/* Top bar */}
            <div
              style={{
                background: themeColors.card,
                borderBottom: `1px solid ${themeColors.border}`,
                padding: '16px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
            <Space>
              <Button
                type="text"
                icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                onClick={() => setCollapsed(!collapsed)}
                style={{ fontSize: 18 }}
              />
              <Title level={4} style={{ margin: 0, color: themeColors.foreground }}>
                {selectedLesson?.title || 'Select a lesson'}
              </Title>
            </Space>
            <Space>
              <Tag color="blue">{course.level}</Tag>
              <Progress
                type="circle"
                percent={Math.round(progressPercentage)}
                width={40}
                strokeColor={themeColors.primary}
              />
            </Space>
          </div>

          {/* Lesson content */}
          <div style={{ padding: '24px' }}>
            {selectedLesson ? (
              <motion.div
                key={selectedLesson.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                    marginBottom: 24,
                  }}
                  styles={{ body: { padding: 0 } }}
                >
                  {/* Video player placeholder */}
                  <div
                    style={{
                      height: 500,
                      background: themeColors.muted,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '12px 12px 0 0',
                    }}
                  >
                    {selectedLesson.videoUrl ? (
                      <video
                        controls
                        style={{ width: '100%', height: '100%', borderRadius: '12px 12px 0 0' }}
                        src={selectedLesson.videoUrl}
                      />
                    ) : (
                      <div style={{ textAlign: 'center' }}>
                        <PlayCircleOutlined
                          style={{ fontSize: 80, color: themeColors.mutedForeground }}
                        />
                        <Text
                          style={{
                            display: 'block',
                            marginTop: 16,
                            color: themeColors.mutedForeground,
                          }}
                        >
                          Video player will appear here
                        </Text>
                      </div>
                    )}
                  </div>

                  {/* Lesson info */}
                  <div style={{ padding: 24 }}>
                    <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                      <div>
                        <Title level={3} style={{ color: themeColors.foreground, marginBottom: 8 }}>
                          {selectedLesson.title}
                        </Title>
                        <Space>
                          <Tag icon={<ClockCircleOutlined />}>
                            {selectedLesson.durationMinutes || 0} minutes
                          </Tag>
                          <Tag icon={<BookOutlined />}>{selectedLesson.type}</Tag>
                        </Space>
                      </div>
                      <Checkbox
                        checked={completedLessons.has(selectedLesson.id)}
                        onChange={(e) => handleLessonComplete(selectedLesson.id, e.target.checked)}
                        style={{ fontSize: 16 }}
                      >
                        <Text style={{ color: themeColors.foreground }}>Mark as complete</Text>
                      </Checkbox>
                    </Space>
                  </div>
                </Card>

                {/* Lesson content/description */}
                {selectedLesson.content && (
                  <Card
                    style={{
                      background: themeColors.card,
                      border: `1px solid ${themeColors.border}`,
                      borderRadius: 12,
                      marginBottom: 24,
                    }}
                    styles={{ body: { padding: 32 } }}
                  >
                    <Title level={4} style={{ color: themeColors.foreground, marginBottom: 16 }}>
                      About this lesson
                    </Title>
                    <Paragraph
                      style={{
                        color: themeColors.foreground,
                        fontSize: 15,
                        lineHeight: 1.8,
                        whiteSpace: 'pre-wrap',
                      }}
                    >
                      {selectedLesson.content}
                    </Paragraph>
                  </Card>
                )}

                {/* Navigation buttons */}
                <Card
                  style={{
                    background: themeColors.card,
                    border: `1px solid ${themeColors.border}`,
                    borderRadius: 12,
                  }}
                  styles={{ body: { padding: 24 } }}
                >
                  <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Button size="large" onClick={() => {
                      // Find previous lesson
                      const allLessons = course.sections.flatMap(s => s.lessons);
                      const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
                      if (currentIndex > 0) {
                        setSelectedLesson(allLessons[currentIndex - 1]);
                      }
                    }}>
                      Previous Lesson
                    </Button>
                    <Button
                      type="primary"
                      size="large"
                      onClick={() => {
                        // Find next lesson
                        const allLessons = course.sections.flatMap(s => s.lessons);
                        const currentIndex = allLessons.findIndex(l => l.id === selectedLesson.id);
                        if (currentIndex < allLessons.length - 1) {
                          setSelectedLesson(allLessons[currentIndex + 1]);
                        } else {
                          message.success('Congratulations! You completed the course!');
                        }
                      }}
                    >
                      Next Lesson
                    </Button>
                  </Space>
                </Card>

                {/* Course completion */}
                {progressPercentage >= 100 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card
                      style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        borderRadius: 12,
                        marginTop: 24,
                        textAlign: 'center',
                      }}
                      styles={{ body: { padding: 40 } }}
                    >
                      <TrophyOutlined style={{ fontSize: 64, color: '#fff', marginBottom: 16 }} />
                      <Title level={2} style={{ color: '#fff', marginBottom: 8 }}>
                        Congratulations!
                      </Title>
                      <Paragraph style={{ color: '#fff', fontSize: 16, marginBottom: 24 }}>
                        You've completed this course. Download your certificate now!
                      </Paragraph>
                      <Button type="primary" size="large" style={{ background: '#fff', color: '#667eea' }}>
                        Download Certificate
                      </Button>
                    </Card>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <Card
                style={{
                  background: themeColors.card,
                  border: `1px solid ${themeColors.border}`,
                  borderRadius: 12,
                  textAlign: 'center',
                  padding: 60,
                }}
              >
                <BookOutlined style={{ fontSize: 80, color: themeColors.mutedForeground }} />
                <Title level={3} style={{ color: themeColors.foreground, marginTop: 24 }}>
                  Select a lesson to start learning
                </Title>
                <Text style={{ color: themeColors.mutedForeground }}>
                  Choose a lesson from the sidebar to begin
                </Text>
              </Card>
            )}
          </div>
          </Content>
        </Layout>
      </div>
    </div>
  );
}
