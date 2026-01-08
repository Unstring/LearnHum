import { Card, Progress, Typography, Space } from 'antd';
import { motion } from 'framer-motion';
import { BookOutlined } from '@ant-design/icons';
import type { ThemeColors } from '../../types';

const { Title, Text } = Typography;

interface ProgressCardProps {
  title: string;
  progress: number;
  total: number;
  completed: number;
  icon?: React.ReactNode;
  color?: string;
  themeColors: ThemeColors;
}

export default function ProgressCard({
  title,
  progress,
  total,
  completed,
  icon = <BookOutlined />,
  color = '#1890ff',
  themeColors,
}: ProgressCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card
        style={{
          background: themeColors.card,
          borderColor: themeColors.cardBorder,
          borderRadius: 8,
        }}
      >
        <Space direction="vertical" size="middle" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Title level={5} style={{ margin: 0, color: themeColors.foreground }}>
              {title}
            </Title>
            <div style={{ fontSize: 24, color }}>{icon}</div>
          </div>

          <Progress
            percent={progress}
            strokeColor={color}
            trailColor={themeColors.muted}
            showInfo={false}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <Text style={{ color: themeColors.mutedForeground }}>
              {completed} of {total} completed
            </Text>
            <Text strong style={{ color }}>
              {progress}%
            </Text>
          </div>
        </Space>
      </Card>
    </motion.div>
  );
}
