import { Card, Space, Button, Divider, Typography } from 'antd';
import {
  PlayCircleOutlined,
  ClockCircleOutlined,
  BookOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import { colors } from '../../theme/colors';
import type { CourseResponse } from '../../api/courses';
import type { ThemeColors } from '../../types';

const { Title, Text } = Typography;

interface CourseSidebarProps {
  course: CourseResponse;
  onEnroll: () => void;
  themeColors: ThemeColors;
}

export default function CourseSidebar({ course, onEnroll, themeColors }: CourseSidebarProps) {
  const totalLessons = course.sections.reduce(
    (acc, section) => acc + section.lessons.length,
    0
  );

  return (
    <Card
      style={{
        position: 'sticky',
        top: 20,
        background: themeColors.card,
        borderColor: themeColors.cardBorder,
        borderRadius: 8,
      }}
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div style={{ textAlign: 'center' }}>
          {course.pricingType === 'FREE' ? (
            <Title level={2} style={{ color: colors.green.primary, marginBottom: 0 }}>
              Free
            </Title>
          ) : (
            <>
              {course.discountPrice && (
                <Text delete style={{ fontSize: 18, color: themeColors.mutedForeground }}>
                  ${course.price}
                </Text>
              )}
              <Title level={2} style={{ marginBottom: 0, color: themeColors.foreground }}>
                ${course.discountPrice || course.price}
              </Title>
            </>
          )}
        </div>

        <Button
          type="primary"
          size="large"
          block
          icon={<PlayCircleOutlined />}
          onClick={onEnroll}
          style={{ height: 48, borderRadius: 8 }}
        >
          Enroll Now
        </Button>

        <Divider style={{ borderColor: themeColors.border }} />

        <Space direction="vertical" size="small" style={{ width: '100%' }}>
          <Text strong style={{ color: themeColors.foreground }}>
            This course includes:
          </Text>
          <Space direction="vertical" size="small">
            <Text style={{ color: themeColors.mutedForeground }}>
              <ClockCircleOutlined /> {Math.floor((course.durationMinutes || 0) / 60)} hours on-demand
              video
            </Text>
            <Text style={{ color: themeColors.mutedForeground }}>
              <BookOutlined /> {course.sections.length} sections
            </Text>
            <Text style={{ color: themeColors.mutedForeground }}>
              <PlayCircleOutlined /> {totalLessons} lectures
            </Text>
            <Text style={{ color: themeColors.mutedForeground }}>
              <CheckCircleOutlined /> Certificate of completion
            </Text>
          </Space>
        </Space>
      </Space>
    </Card>
  );
}
