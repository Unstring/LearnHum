import { Card, Tag, Typography, Space, Button } from 'antd';
import { ClockCircleOutlined, UserOutlined, StarFilled, BookOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import type { CourseResponse } from '../../api/courses';
import type { ThemeColors } from '../../types';

const { Title, Text, Paragraph } = Typography;

interface CourseCardProps {
  course: CourseResponse;
  index?: number;
  themeColors: ThemeColors;
}

export default function CourseCard({ course, index = 0, themeColors }: CourseCardProps) {
  const navigate = useNavigate();

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'BEGINNER':
        return 'green';
      case 'INTERMEDIATE':
        return 'orange';
      case 'ADVANCED':
        return 'red';
      default:
        return 'default';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <Card
        hoverable
        style={{
          background: themeColors.card,
          borderColor: themeColors.border,
          border: `1px solid ${themeColors.border}`,
          borderRadius: 12,
          height: '100%',
        }}
        cover={
          <div
            style={{
              height: 180,
              background: course.thumbnailUrl
                ? `url(${course.thumbnailUrl}) center/cover`
                : themeColors.muted,
              position: 'relative',
              borderRadius: '12px 12px 0 0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!course.thumbnailUrl && (
              <BookOutlined style={{ fontSize: 48, color: themeColors.mutedForeground }} />
            )}
            {course.featured && (
              <Tag color="gold" style={{ position: 'absolute', top: 10, right: 10 }}>
                Featured
              </Tag>
            )}
          </div>
        }
        onClick={() => navigate(`/courses/${course.id}`)}
      >
        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <Tag color={getLevelColor(course.level)}>{course.level}</Tag>

          <Title level={5} style={{ marginTop: 8, marginBottom: 8, color: themeColors.foreground }}>
            {course.title}
          </Title>

          <Paragraph
            ellipsis={{ rows: 2 }}
            style={{ marginBottom: 12, color: themeColors.mutedForeground }}
          >
            {course.shortDescription || 'No description available'}
          </Paragraph>

          <Space split="|" size="small">
            <Text style={{ color: themeColors.mutedForeground }}>
              <ClockCircleOutlined />{' '}
              {course.durationMinutes ? Math.floor(course.durationMinutes / 60) : 0}h
            </Text>
            <Text style={{ color: themeColors.mutedForeground }}>
              <UserOutlined /> {course.totalEnrollments}
            </Text>
            {course.averageRating > 0 && (
              <Text style={{ color: themeColors.mutedForeground }}>
                <StarFilled style={{ color: '#faad14' }} /> {course.averageRating.toFixed(1)}
              </Text>
            )}
          </Space>

          <div
            style={{
              marginTop: 12,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              {course.pricingType === 'FREE' ? (
                <Text strong style={{ fontSize: 18, color: '#52c41a' }}>
                  Free
                </Text>
              ) : (
                <Space>
                  {course.discountPrice && (
                    <Text delete style={{ color: themeColors.mutedForeground }}>
                      ${course.price}
                    </Text>
                  )}
                  <Text strong style={{ fontSize: 18, color: themeColors.foreground }}>
                    ${course.discountPrice || course.price}
                  </Text>
                </Space>
              )}
            </div>
            <Button type="primary" size="small">
              View
            </Button>
          </div>
        </Space>
      </Card>
    </motion.div>
  );
}
