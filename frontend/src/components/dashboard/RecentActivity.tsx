import { Card, List, Typography, Space, Tag } from 'antd';
import { ClockCircleOutlined } from '@ant-design/icons';
import { motion } from 'framer-motion';
import type { ThemeColors } from '../../types';

const { Title, Text } = Typography;

interface Activity {
  id: string;
  type: string;
  title: string;
  description: string;
  timestamp: string;
  status?: string;
}

interface RecentActivityProps {
  activities: Activity[];
  themeColors: ThemeColors;
}

export default function RecentActivity({ activities, themeColors }: RecentActivityProps) {
  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'completed':
        return 'green';
      case 'in-progress':
        return 'blue';
      case 'pending':
        return 'orange';
      default:
        return 'default';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Card
        style={{
          background: themeColors.card,
          borderColor: themeColors.cardBorder,
          borderRadius: 8,
        }}
      >
        <Title level={4} style={{ marginBottom: 16, color: themeColors.foreground }}>
          Recent Activity
        </Title>
        <List
          dataSource={activities}
          renderItem={(activity) => (
            <List.Item style={{ border: 'none', padding: '12px 0' }}>
              <List.Item.Meta
                title={
                  <Space>
                    <Text strong style={{ color: themeColors.foreground }}>
                      {activity.title}
                    </Text>
                    {activity.status && (
                      <Tag color={getStatusColor(activity.status)}>{activity.status}</Tag>
                    )}
                  </Space>
                }
                description={
                  <Space direction="vertical" size={4}>
                    <Text style={{ color: themeColors.mutedForeground }}>
                      {activity.description}
                    </Text>
                    <Text style={{ fontSize: 12, color: themeColors.mutedForeground }}>
                      <ClockCircleOutlined /> {activity.timestamp}
                    </Text>
                  </Space>
                }
              />
            </List.Item>
          )}
        />
      </Card>
    </motion.div>
  );
}
